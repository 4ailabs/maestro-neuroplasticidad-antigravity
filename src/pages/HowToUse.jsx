import { HelpCircle } from 'lucide-react';
import './HowToUse.css';

export function HowToUse() {
    return (
        <div className="how-to-use-page">
            <div className="how-to-use-container">
                <h1>
                    <HelpCircle size={32} className="page-title-icon" />
                    Cómo Usar Esta App
                </h1>

                <section className="guide-section">
                    <h2>¿Qué es Maestro de Regulación y Neuroplasticidad?</h2>
                    <p>
                        Soy tu asistente de IA especializado en el contenido del Día 1 del Seminario Internacional
                        de Inteligencia Energética. Puedo responder preguntas, explicar conceptos, dar ejemplos,
                        y guiarte en ejercicios prácticos.
                    </p>
                </section>

                <section className="guide-section">
                    <h2>Cómo Hacer Preguntas</h2>
                    <ul>
                        <li><strong>Sé específico:</strong> "¿Qué es la teoría polivagal?" es mejor que "Háblame del sistema nervioso"</li>
                        <li><strong>Pide ejemplos:</strong> "Dame un ejemplo de cómo usar la palanca de lenguaje"</li>
                        <li><strong>Profundiza:</strong> Si algo no queda claro, pide que lo explique de otra forma</li>
                        <li><strong>Conecta conceptos:</strong> "¿Cómo se relaciona la ventana de tolerancia con la neuroplasticidad?"</li>
                    </ul>
                </section>

                <section className="guide-section">
                    <h2>Modos Disponibles</h2>
                    <div className="modes-grid">
                        <div className="mode-card">
                            <div className="mode-icon">✓</div>
                            <h3>Quiz</h3>
                            <p>Pon a prueba tu conocimiento con preguntas sobre el contenido</p>
                        </div>
                        <div className="mode-card">
                            <div className="mode-icon">○</div>
                            <h3>Profundizar</h3>
                            <p>Explora más allá de lo básico con ciencia y matices</p>
                        </div>
                        <div className="mode-card">
                            <div className="mode-icon">●</div>
                            <h3>Ejemplos</h3>
                            <p>Obtén ejemplos prácticos y aplicables a tu vida</p>
                        </div>
                        <div className="mode-card">
                            <div className="mode-icon">▶</div>
                            <h3>Ejercicios</h3>
                            <p>Practica técnicas guiadas paso a paso</p>
                        </div>
                    </div>
                </section>

                <section className="guide-section">
                    <h2>Consejos para Mejores Respuestas</h2>
                    <ul>
                        <li>Si una explicación no te queda clara, pide que la explique de otra forma</li>
                        <li>Pregunta sobre aplicaciones prácticas: "¿Cómo uso esto en mi día a día?"</li>
                        <li>Pide que conecte conceptos entre sí</li>
                        <li>No dudes en pedir que profundice en cualquier tema</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
