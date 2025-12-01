import { useEffect, useRef, useState } from 'react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import './MessageList.css';

export function MessageList({ messages, isLoading }) {
    const messagesEndRef = useRef(null);
    const listRef = useRef(null);
    const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
    const prevMessagesLength = useRef(messages.length);

    const scrollToBottom = (behavior = 'smooth') => {
        messagesEndRef.current?.scrollIntoView({ behavior });
    };

    // Detectar si el usuario subió el scroll
    const handleScroll = () => {
        if (!listRef.current) return;
        const { scrollTop, scrollHeight, clientHeight } = listRef.current;
        // Si está a menos de 100px del final, activamos auto-scroll
        const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
        setShouldAutoScroll(isNearBottom);
    };

    useEffect(() => {
        // Si es un mensaje nuevo, scroll suave
        if (messages.length > prevMessagesLength.current) {
            scrollToBottom('smooth');
            setShouldAutoScroll(true); // Forzar auto-scroll en mensaje nuevo
        }
        // Si es actualización de streaming (mismo largo) y debería hacer scroll
        else if (shouldAutoScroll) {
            // Usamos 'auto' para evitar saltos durante el streaming rápido
            scrollToBottom('auto');
        }

        prevMessagesLength.current = messages.length;
    }, [messages, isLoading, shouldAutoScroll]);

    return (
        <div
            className="message-list"
            ref={listRef}
            onScroll={handleScroll}
        >
            {messages.map((message, index) => (
                <MessageBubble key={index} message={message} />
            ))}

            {isLoading && <TypingIndicator />}

            <div ref={messagesEndRef} />
        </div>
    );
}
