import { Copy, Check, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { formatMarkdown } from '../../utils/helpers';
import './MessageBubble.css';

export function MessageBubble({ message }) {
    const [copied, setCopied] = useState(false);
    const isUser = message.role === 'user';

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(message.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Error al copiar:', err);
        }
    };

    return (
        <div className={`message-bubble ${isUser ? 'message-user' : 'message-assistant'}`}>
            {!isUser && (
                <div className="message-avatar">
                    <GraduationCap size={20} strokeWidth={2} />
                </div>
            )}

            <div className="message-content-wrapper">
                <div
                    className="message-content"
                    dangerouslySetInnerHTML={{ __html: formatMarkdown(message.content) }}
                />

                {!isUser && (
                    <button
                        className="copy-button"
                        onClick={handleCopy}
                        title="Copiar mensaje"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                )}
            </div>
        </div>
    );
}
