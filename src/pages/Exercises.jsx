import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { EXERCISES } from '../config/content';
import './Exercises.css';

export function Exercises() {
    const navigate = useNavigate();

    const handleExerciseClick = (exercise) => {
        navigate('/', { state: { initialMessage: `Guíame en: ${exercise.name}` } });
    };

    return (
        <div className="exercises-page">
            <div className="exercises-container">
                <h1 className="exercises-title">
                    <Icons.Target size={32} className="page-title-icon" />
                    Ejercicios Disponibles
                </h1>

                <div className="exercise-categories">
                    {EXERCISES.map(category => {
                        const IconComponent = Icons[category.icon];

                        return (
                            <div key={category.id} className="exercise-category">
                                <h2 className="category-title">
                                    {IconComponent && <IconComponent size={24} className="category-icon" />}
                                    {category.title}
                                </h2>

                                <div className="exercise-items">
                                    {category.items.map(exercise => (
                                        <button
                                            key={exercise.id}
                                            className="exercise-button"
                                            onClick={() => handleExerciseClick(exercise)}
                                        >
                                            <span className="exercise-name">{exercise.name}</span>
                                            <Icons.ArrowRight size={20} className="exercise-arrow" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
