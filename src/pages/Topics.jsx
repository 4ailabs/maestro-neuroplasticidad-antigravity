import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { DAY1_TOPICS } from '../config/content';
import './Topics.css';

export function Topics() {
    const [expandedTopics, setExpandedTopics] = useState([]);
    const navigate = useNavigate();

    const toggleTopic = (id) => {
        setExpandedTopics(prev =>
            prev.includes(id)
                ? prev.filter(topicId => topicId !== id)
                : [...prev, id]
        );
    };

    const handleSubtopicClick = (topic, subtopic) => {
        navigate('/', { state: { initialMessage: `Explícame sobre: ${subtopic}` } });
    };

    return (
        <div className="topics-page">
            <div className="topics-container">
                <h1 className="topics-title">
                    <Icons.BookOpen size={32} className="page-title-icon" />
                    Temas del Día 1
                </h1>

                <div className="topics-list">
                    {DAY1_TOPICS.map(topic => {
                        const isExpanded = expandedTopics.includes(topic.id);
                        const IconComponent = Icons[topic.icon];

                        return (
                            <div key={topic.id} className="topic-item">
                                <button
                                    className="topic-header"
                                    onClick={() => toggleTopic(topic.id)}
                                >
                                    {IconComponent && <IconComponent size={24} className="topic-icon" />}
                                    <span className="topic-title-text">{topic.title}</span>
                                    {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                </button>

                                {isExpanded && (
                                    <ul className="subtopics-list">
                                        {topic.subtopics.map((subtopic, index) => (
                                            <li key={index} className="subtopic-item">
                                                <button
                                                    className="subtopic-button"
                                                    onClick={() => handleSubtopicClick(topic, subtopic)}
                                                >
                                                    • {subtopic}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
