import { useState, useCallback, useEffect } from 'react';
import { sendMessage, convertToGeminiFormat } from '../services/gemini';
import { SYSTEM_PROMPT } from '../config/systemPrompt';

const STORAGE_KEY = 'maestro-dia-1-conversations';

/**
 * Hook personalizado para manejar el chat con Gemini
 */
export function useChat(conversationId = 'default') {
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Cargar conversación desde localStorage al montar
    useEffect(() => {
        loadConversation();
    }, [conversationId]);

    // Guardar conversación en localStorage cuando cambian los mensajes
    useEffect(() => {
        if (messages.length > 0) {
            saveConversation();
        }
    }, [messages]);

    const loadConversation = () => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const conversations = JSON.parse(stored);
                const conversation = conversations[conversationId];
                if (conversation) {
                    setMessages(conversation.messages || []);
                }
            }
        } catch (err) {
            console.error('Error al cargar conversación:', err);
        }
    };

    const saveConversation = () => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            const conversations = stored ? JSON.parse(stored) : {};

            conversations[conversationId] = {
                id: conversationId,
                messages,
                updatedAt: new Date().toISOString(),
            };

            localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
        } catch (err) {
            console.error('Error al guardar conversación:', err);
        }
    };

    const [dailyCount, setDailyCount] = useState(0);
    const DAILY_LIMIT = 20;
    const LIMIT_STORAGE_KEY = 'maestro-dia-1-daily-limit';

    // Cargar contador diario
    useEffect(() => {
        const loadDailyLimit = () => {
            try {
                const stored = localStorage.getItem(LIMIT_STORAGE_KEY);
                if (stored) {
                    const { count, date } = JSON.parse(stored);
                    const today = new Date().toDateString();

                    // Si es un día diferente, reiniciar contador
                    if (date !== today) {
                        setDailyCount(0);
                        localStorage.setItem(LIMIT_STORAGE_KEY, JSON.stringify({ count: 0, date: today }));
                    } else {
                        setDailyCount(count);
                    }
                } else {
                    // Inicializar si no existe
                    const today = new Date().toDateString();
                    localStorage.setItem(LIMIT_STORAGE_KEY, JSON.stringify({ count: 0, date: today }));
                }
            } catch (err) {
                console.error('Error al cargar límite diario:', err);
            }
        };
        loadDailyLimit();
    }, []);

    const incrementDailyCount = useCallback(() => {
        const newCount = dailyCount + 1;
        setDailyCount(newCount);
        const today = new Date().toDateString();
        localStorage.setItem(LIMIT_STORAGE_KEY, JSON.stringify({ count: newCount, date: today }));
    }, [dailyCount]);

    const sendUserMessage = useCallback(async (content) => {
        if (!content.trim()) return;

        // Verificar límite diario
        if (dailyCount >= DAILY_LIMIT) {
            setError(`Has alcanzado el límite diario de ${DAILY_LIMIT} mensajes. El contador se reiniciará mañana.`);
            return;
        }

        setError(null);

        // Agregar mensaje del usuario
        const userMessage = {
            role: 'user',
            content: content.trim(),
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        incrementDailyCount(); // Incrementar contador al enviar

        try {
            // Convertir mensajes al formato de Gemini
            const allMessages = [...messages, userMessage];
            const geminiMessages = convertToGeminiFormat(allMessages);

            // Enviar a Gemini
            const response = await sendMessage(geminiMessages, SYSTEM_PROMPT);

            // Agregar respuesta del asistente
            const assistantMessage = {
                role: 'assistant',
                content: response,
                timestamp: new Date().toISOString(),
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (err) {
            console.error('Error al enviar mensaje:', err);
            setError(err.message || 'Error al obtener respuesta del Maestro');

            // Remover el mensaje del usuario si hubo error
            setMessages(prev => prev.slice(0, -1));
            // Opcional: decrementar contador si falla, pero por simplicidad lo dejamos así
        } finally {
            setIsLoading(false);
        }
    }, [messages, dailyCount, incrementDailyCount]);

    // ... (resto del código igual)

    return {
        messages,
        isLoading,
        error,
        sendMessage: sendUserMessage,
        clearConversation,
        startNewConversation,
        dailyCount,
        dailyLimit: DAILY_LIMIT,
        isLimitReached: dailyCount >= DAILY_LIMIT,
        remainingMessages: Math.max(0, DAILY_LIMIT - dailyCount)
    };
}

/**
 * Hook para obtener todas las conversaciones guardadas
 */
export function useConversations() {
    const [conversations, setConversations] = useState([]);

    const loadConversations = useCallback(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const data = JSON.parse(stored);
                const list = Object.values(data).sort((a, b) =>
                    new Date(b.updatedAt) - new Date(a.updatedAt)
                );
                setConversations(list);
            }
        } catch (err) {
            console.error('Error al cargar conversaciones:', err);
        }
    }, []);

    const deleteConversation = useCallback((id) => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const data = JSON.parse(stored);
                delete data[id];
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
                loadConversations();
            }
        } catch (err) {
            console.error('Error al eliminar conversación:', err);
        }
    }, [loadConversations]);

    useEffect(() => {
        loadConversations();
    }, [loadConversations]);

    return {
        conversations,
        loadConversations,
        deleteConversation,
    };
}
