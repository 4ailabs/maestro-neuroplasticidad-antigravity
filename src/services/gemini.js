import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn('⚠️ VITE_GEMINI_API_KEY no está configurada. La aplicación no funcionará correctamente.');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

/**
 * Envía un mensaje al modelo Gemini y obtiene una respuesta
 * @param {Array} messages - Array de mensajes con formato {role: 'user'|'model', parts: [{text: string}]}
 * @param {string} systemPrompt - Instrucciones del sistema para el modelo
 * @returns {Promise<string>} - Respuesta del modelo
 */
export async function sendMessage(messages, systemPrompt) {
    try {
        // Usamos gemini-2.0-flash ya que es el modelo disponible para esta API key
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.0-flash',
            systemInstruction: systemPrompt,
        });

        // Configuración de generación
        const generationConfig = {
            temperature: 0.7,
            topP: 0.95,
            topK: 40,
            maxOutputTokens: 8192,
        };

        // Configuración de seguridad (permisiva para contenido educativo)
        const safetySettings = [
            {
                category: 'HARM_CATEGORY_HARASSMENT',
                threshold: 'BLOCK_NONE',
            },
            {
                category: 'HARM_CATEGORY_HATE_SPEECH',
                threshold: 'BLOCK_NONE',
            },
            {
                category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                threshold: 'BLOCK_NONE',
            },
            {
                category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                threshold: 'BLOCK_NONE',
            },
        ];

        // Iniciar chat con historial
        const chat = model.startChat({
            generationConfig,
            safetySettings,
            history: messages.slice(0, -1), // Todos menos el último mensaje
        });

        // Enviar el último mensaje
        const lastMessage = messages[messages.length - 1];
        const result = await chat.sendMessage(lastMessage.parts[0].text);
        const response = await result.response;

        return response.text();
    } catch (error) {
        console.error('Error al comunicarse con Gemini:', error);

        // Mensajes de error más amigables
        if (error.message?.includes('API key')) {
            throw new Error('API key inválida o no configurada. Por favor verifica tu archivo .env');
        }

        if (error.message?.includes('quota')) {
            throw new Error('Se ha excedido la cuota de la API. Por favor intenta más tarde.');
        }

        if (error.message?.includes('safety')) {
            throw new Error('La respuesta fue bloqueada por filtros de seguridad. Por favor reformula tu pregunta.');
        }

        throw new Error(`Error al obtener respuesta: ${error.message}`);
    }
}

/**
 * Convierte mensajes del formato de la app al formato de Gemini
 * @param {Array} appMessages - Mensajes en formato {role: 'user'|'assistant', content: string}
 * @returns {Array} - Mensajes en formato Gemini
 */
export function convertToGeminiFormat(appMessages) {
    return appMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
    }));
}

/**
 * Verifica si la API key está configurada
 * @returns {boolean}
 */
export function isApiKeyConfigured() {
    return !!API_KEY && API_KEY !== 'your_api_key_here';
}
