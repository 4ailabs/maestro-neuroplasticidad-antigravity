import { Menu, Moon, Sun, GraduationCap } from 'lucide-react';
import './Header.css';

export function Header({ onMenuToggle, theme, onThemeToggle }) {
    return (
        <header className="header">
            <div className="header-content">
                <button
                    className="btn-icon menu-toggle"
                    onClick={onMenuToggle}
                    aria-label="Toggle menu"
                >
                    <Menu size={24} />
                </button>

                <div className="header-title">
                    <h1 className="header-logo">
                        <GraduationCap size={28} className="header-icon" />
                        Maestro de Regulación y Neuroplasticidad
                    </h1>
                    <p className="header-subtitle">Seminario de Inteligencia Energética</p>
                </div>

                <button
                    className="btn-icon theme-toggle"
                    onClick={onThemeToggle}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>
        </header>
    );
}
