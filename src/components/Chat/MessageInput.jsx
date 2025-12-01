import { Send } from 'lucide-react';
import { useState } from 'react';
import './MessageInput.css';

export function MessageInput({ onSend, disabled }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSend(input);
            setInput('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form className="message-input-form" onSubmit={handleSubmit}>
            <textarea
                className="message-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Hazme una pregunta sobre el Día 1..."
                disabled={disabled}
                rows={1}
            />
            <button
                type="submit"
                className="btn btn-primary send-button"
                disabled={disabled || !input.trim()}
                aria-label="Enviar mensaje"
            >
                <Send size={20} />
            </button>
        </form>
    );
}
