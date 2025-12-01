import { History } from 'lucide-react';
import './Conversations.css';

export function Conversations() {
    return (
        <div className="conversations-page">
            <div className="conversations-container">
                <h1>
                    <History size={32} className="page-title-icon" />
                    Mis Conversaciones
                </h1>
                <div className="coming-soon">
                    <p>Esta función estará disponible próximamente.</p>
                    <p className="text-muted">Por ahora, todas tus conversaciones se guardan automáticamente.</p>
                </div>
            </div>
        </div>
    );
}
