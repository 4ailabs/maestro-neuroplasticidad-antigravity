import * as Icons from 'lucide-react';
import { QUICK_ACTIONS } from '../../config/content';
import './QuickActions.css';

export function QuickActions({ onActionClick, disabled }) {
    return (
        <div className="quick-actions">
            {QUICK_ACTIONS.map(action => {
                const IconComponent = Icons[action.icon];

                return (
                    <button
                        key={action.id}
                        className="quick-action-button"
                        onClick={() => onActionClick(action)}
                        disabled={disabled}
                    >
                        {IconComponent && <IconComponent size={16} className="action-icon" />}
                        <span className="action-label">{action.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
