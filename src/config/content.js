export const DAY1_TOPICS = [
    {
        id: 1,
        title: 'Neurobiología de la Regulación',
        icon: 'Brain',
        subtopics: [
            'El cerebro triuno',
            'Teoría Polivagal de Stephen Porges',
            'Los 3 estados del sistema nervioso',
            'Neurocepción',
            'El sistema de conexión social',
            'Co-regulación'
        ]
    },
    {
        id: 2,
        title: 'La Ventana de Tolerancia',
        icon: 'Target',
        subtopics: [
            'Qué es y cómo funciona',
            'Hiperactivación vs Hipoactivación',
            'Factores que expanden la ventana',
            'Factores que estrechan la ventana',
            'Cómo medir tu ventana'
        ]
    },
    {
        id: 3,
        title: 'Técnicas de Regulación',
        icon: 'Wind',
        subtopics: [
            'Respiración 4-7-8',
            'Abrazo de mariposa',
            'Orientación 5-4-3-2-1',
            'Contacto tranquilizador',
            'Técnicas para hiperactivación',
            'Técnicas para hipoactivación'
        ]
    },
    {
        id: 4,
        title: 'Las 4 Palancas del Estado',
        icon: 'Sliders',
        subtopics: [
            'Estados vs Rasgos',
            'Palanca de Fisiología',
            'Palanca de Enfoque (SRA)',
            'Palanca de Lenguaje',
            'Palanca de Imaginación',
            'Combinando palancas'
        ]
    },
    {
        id: 5,
        title: 'Neuroplasticidad',
        icon: 'RefreshCw',
        subtopics: [
            'El cerebro puede cambiar',
            'Regla de Hebb',
            'Los 3 componentes del cambio',
            'El mito de los 21 días',
            'Factores que optimizan el cambio',
            'El compromiso de 90 días'
        ]
    },
    {
        id: 6,
        title: 'Recursos Personales',
        icon: 'Gem',
        subtopics: [
            'Qué es un recurso',
            'Personas seguras',
            'Lugares de paz',
            'Cualidades y fortalezas',
            'Memorias de capacidad',
            'Kit de emergencia'
        ]
    },
    {
        id: 7,
        title: 'Rituales de Consolidación',
        icon: 'Sunrise',
        subtopics: [
            'Ritual matutino',
            'Pausas de regulación',
            'Ritual nocturno',
            'Construyendo el hábito'
        ]
    }
];

export const EXERCISES = [
    {
        id: 'regulation',
        title: 'Regulación',
        icon: 'Wind',
        items: [
            { id: 'breathing-478', name: 'Respiración 4-7-8 guiada' },
            { id: 'orientation-54321', name: 'Orientación 5-4-3-2-1' },
            { id: 'butterfly-hug', name: 'Abrazo de mariposa' },
            { id: 'soothing-touch', name: 'Contacto tranquilizador' }
        ]
    },
    {
        id: 'levers',
        title: 'Las 4 Palancas',
        icon: 'Sliders',
        items: [
            { id: 'physiology', name: 'Ejercicio de Fisiología' },
            { id: 'focus', name: 'Ejercicio de Enfoque' },
            { id: 'language', name: 'Ejercicio de Lenguaje (re-etiquetado)' },
            { id: 'imagination', name: 'Ejercicio de Imaginación (visualización)' }
        ]
    },
    {
        id: 'resources',
        title: 'Recursos',
        icon: 'Gem',
        items: [
            { id: 'identify-resources', name: 'Identificar mis recursos' },
            { id: 'visualize-resource', name: 'Visualizar un recurso' },
            { id: 'emergency-kit', name: 'Crear mi kit de emergencia' }
        ]
    },
    {
        id: 'integration',
        title: 'Integración',
        icon: 'Sparkles',
        items: [
            { id: 'morning-ritual', name: 'Diseñar mi ritual matutino' },
            { id: '90-day-practice', name: 'Planear mi práctica de 90 días' },
            { id: 'pattern-change', name: 'Identificar mi patrón a cambiar' }
        ]
    }
];

export const SUGGESTED_PROMPTS = [
    'Explícame la teoría polivagal',
    '¿Cómo funciona la respiración 4-7-8?',
    'Quiero entender las 4 palancas',
    '¿Qué es la neuroplasticidad?',
    'Guíame en un ejercicio de regulación',
    '¿Cómo puedo expandir mi ventana de tolerancia?'
];

export const QUICK_ACTIONS = [
    { id: 'quiz', icon: 'FileText', label: 'Hazme un quiz' },
    { id: 'deepen', icon: 'Microscope', label: 'Profundiza más' },
    { id: 'example', icon: 'Lightbulb', label: 'Dame un ejemplo' },
    { id: 'exercise', icon: 'Activity', label: 'Guíame en un ejercicio' }
];
