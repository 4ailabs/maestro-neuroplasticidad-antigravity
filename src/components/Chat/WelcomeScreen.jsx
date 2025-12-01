import { GraduationCap } from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../../config/content';
import './WelcomeScreen.css';

export function WelcomeScreen({ onPromptClick }) {
    return (
        <div className="welcome-screen">
            <div className="welcome-card">
                <div className="welcome-icon">
                    <GraduationCap size={64} strokeWidth={1.5} />
                </div>
                <h2 className="welcome-title">MAESTRO DE REGULACIÓN Y NEUROPLASTICIDAD</h2>

                <p className="welcome-text">
                    Soy tu guía para profundizar en todo lo que aprendiste en el Día 1 del seminario.
                </p>

                <div className="welcome-topics">
                    <p className="welcome-subtitle">Puedes preguntarme sobre:</p>
                    <ul className="topics-list">
                        <li>• Los 3 estados del sistema nervioso</li>
                        <li>• La ventana de tolerancia</li>
                        <li>• Técnicas de regulación</li>
                        <li>• Las 4 palancas del estado</li>
                        <li>• Neuroplasticidad y cambio</li>
                        <li>• Recursos personales</li>
                        <li>• Cómo aplicar todo esto en tu vida</li>
                    </ul>
                </div>

                <p className="welcome-question">¿Qué te gustaría explorar?</p>
            </div>

            <div className="suggested-prompts">
                <p className="prompts-label">Sugerencias de inicio:</p>
                <div className="prompts-grid">
                    {SUGGESTED_PROMPTS.map((prompt, index) => (
                        <button
                            key={index}
                            className="prompt-button"
                            onClick={() => onPromptClick(prompt)}
                        >
                            {prompt}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
