/**
 * Formatea texto markdown simple a HTML
 * Soporta: negritas, listas, emojis
 */
export function formatMarkdown(text) {
    if (!text) return '';

    let formatted = text;

    // Negritas: **texto** -> <strong>texto</strong>
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Listas con bullets
    formatted = formatted.replace(/^[•\-\*]\s+(.+)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    // Saltos de línea
    formatted = formatted.replace(/\n\n/g, '</p><p>');
    formatted = `<p>${formatted}</p>`;

    return formatted;
}

/**
 * Extrae el primer mensaje de una conversación para preview
 */
export function getConversationPreview(messages) {
    if (!messages || messages.length === 0) return 'Sin mensajes';

    const firstUserMessage = messages.find(m => m.role === 'user');
    if (!firstUserMessage) return 'Sin mensajes';

    const preview = firstUserMessage.content.substring(0, 100);
    return preview.length < firstUserMessage.content.length ? `${preview}...` : preview;
}

/**
 * Formatea una fecha de forma amigable
 */
export function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;

    return date.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'short'
    });
}

/**
 * Copia texto al portapapeles
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Error al copiar:', err);
        return false;
    }
}
