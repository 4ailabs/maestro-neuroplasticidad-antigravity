import { Settings as SettingsIcon } from 'lucide-react';
import './Settings.css';

export function Settings() {
    const handleClearData = () => {
        if (confirm('¿Estás seguro de que quieres borrar todas las conversaciones?')) {
            localStorage.removeItem('maestro-dia-1-conversations');
            alert('Conversaciones borradas');
        }
    };

    const getDailyUsage = () => {
        try {
            const stored = localStorage.getItem('maestro-dia-1-daily-limit');
            return stored ? { count: JSON.parse(stored).count, limit: 20 } : { count: 0, limit: 20 };
        } catch {
            return { count: 0, limit: 20 };
        }
    };

    return (
        <div className="settings-page">
            <div className="settings-container">
                <h1>
                    <SettingsIcon size={32} className="page-title-icon" />
                    Configuración
                </h1>

                <section className="settings-section">
                    <h2>Uso Diario</h2>
                    <div className="usage-stats">
                        <p>Mensajes enviados hoy: <strong>{getDailyUsage().count}</strong></p>
                        <p>Límite diario: <strong>{getDailyUsage().limit}</strong></p>
                        <p className="text-muted text-small">El límite se reinicia automáticamente a medianoche.</p>
                    </div>
                </section>

                <section className="settings-section">
                    <h2>Datos</h2>
                    <button className="btn btn-secondary" onClick={handleClearData}>
                        Borrar todas las conversaciones
                    </button>
                </section>

                <section className="settings-section">
                    <h2>Acerca de</h2>
                    <p><strong>Maestro de Regulación y Neuroplasticidad</strong></p>
                    <p>Asistente de IA para el Seminario Internacional de Inteligencia Energética</p>
                    <p className="text-muted text-small">Creado por Dr. Miguel Ojeda Ríos</p>
                    <p className="text-muted text-small mt-md">Powered by Google Gemini</p>
                </section>
            </div>
        </div>
    );
}
