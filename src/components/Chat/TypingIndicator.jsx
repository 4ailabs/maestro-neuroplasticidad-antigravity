import { GraduationCap } from 'lucide-react';
import './TypingIndicator.css';

export function TypingIndicator() {
    return (
        <div className="typing-indicator">
            <div className="typing-avatar">
                <GraduationCap size={20} strokeWidth={2} />
            </div>
            <div className="typing-dots">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </div>
    );
}
