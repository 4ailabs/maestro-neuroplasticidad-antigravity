import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useChat } from '../hooks/useChat';
import { WelcomeScreen } from '../components/Chat/WelcomeScreen';
import { MessageList } from '../components/Chat/MessageList';
import { QuickActions } from '../components/Chat/QuickActions';
import { MessageInput } from '../components/Chat/MessageInput';
import { AlertCircle } from 'lucide-react';
import { isApiKeyConfigured } from '../services/gemini';
import './Chat.css';

export function Chat() {
    const { messages, isLoading, error, sendMessage, dailyCount, dailyLimit, isLimitReached } = useChat();
    const hasApiKey = isApiKeyConfigured();
    const location = useLocation();

    useEffect(() => {
        if (location.state?.initialMessage) {
            sendMessage(location.state.initialMessage);
            // Limpiar el state para no volver a enviar el mensaje si se refresca
            window.history.replaceState({}, document.title);
        }
    }, [location.state, sendMessage]);

    const handlePromptClick = (prompt) => {
        sendMessage(prompt);
    };

    const handleQuickAction = (action) => {
        const actionMessages = {
            quiz: 'Hazme un quiz sobre el contenido del Día 1',
            deepen: 'Profundiza más en el último tema que discutimos',
            example: 'Dame un ejemplo práctico del último concepto',
            exercise: 'Guíame en un ejercicio de regulación'
        };

        sendMessage(actionMessages[action.id] || action.label);
    };

    if (!hasApiKey) {
        return (
            <div className="chat-page">
                <div className="api-key-warning">
                    <AlertCircle size={48} />
                    <h2>API Key No Configurada</h2>
                    <p>
                        Para usar Maestro de Regulación y Neuroplasticidad, necesitas configurar tu API key de Google Gemini.
                    </p>
                    <ol>
                        <li>Obtén tu API key en: <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">Google AI Studio</a></li>
                        <li>Crea un archivo <code>.env</code> en la raíz del proyecto</li>
                        <li>Agrega: <code>VITE_GEMINI_API_KEY=tu_api_key_aquí</code></li>
                        <li>Reinicia el servidor de desarrollo</li>
                    </ol>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-page">
            <div className="chat-header-info">
                <span className={`message-counter ${isLimitReached ? 'limit-reached' : ''}`}>
                    Mensajes hoy: {dailyCount}/{dailyLimit}
                </span>
            </div>

            {messages.length === 0 && !isLoading ? (
                <WelcomeScreen onPromptClick={handlePromptClick} />
            ) : (
                <MessageList messages={messages} isLoading={isLoading} />
            )}

            {error && (
                <div className="error-message">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                </div>
            )}

            {isLimitReached && (
                <div className="limit-banner">
                    <AlertCircle size={20} />
                    <span>Has alcanzado el límite diario de mensajes. Vuelve mañana para continuar.</span>
                </div>
            )}

            <div className="chat-input-area">
                <QuickActions onActionClick={handleQuickAction} disabled={isLoading || isLimitReached} />
                <MessageInput onSend={sendMessage} disabled={isLoading || isLimitReached} />
            </div>
        </div>
    );
}
