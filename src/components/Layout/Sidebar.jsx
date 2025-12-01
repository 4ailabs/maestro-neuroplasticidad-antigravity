import { Link, useLocation } from 'react-router-dom';
import {
    BookOpen,
    MessageSquarePlus,
    History,
    Dumbbell,
    HelpCircle,
    Settings,
    X
} from 'lucide-react';
import './Sidebar.css';

const menuItems = [
    { path: '/topics', icon: BookOpen, label: 'Temas del Día 1' },
    { path: '/', icon: MessageSquarePlus, label: 'Nueva conversación' },
    { path: '/conversations', icon: History, label: 'Mis conversaciones' },
    { path: '/exercises', icon: Dumbbell, label: 'Ejercicios prácticos' },
    { path: '/how-to-use', icon: HelpCircle, label: 'Cómo usar esta app' },
    { path: '/settings', icon: Settings, label: 'Configuración' },
];

export function Sidebar({ isOpen, onClose }) {
    const location = useLocation();

    return (
        <>
            {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <h2>Menú</h2>
                    <button
                        className="btn-icon"
                        onClick={onClose}
                        aria-label="Close menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map(item => {
                        const IconComponent = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                                onClick={onClose}
                            >
                                <IconComponent size={20} className="sidebar-link-icon" />
                                <span className="sidebar-link-label">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
}
