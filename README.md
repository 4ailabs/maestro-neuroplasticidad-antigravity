# 🎓 Maestro Día 1

Asistente de IA especializado en el contenido del Día 1 del Seminario Internacional de Inteligencia Energética.

## 🌟 Características

- **Chat Inteligente**: Conversa con un experto en todo el contenido del Día 1
- **Índice de Temas**: Navega por los 7 módulos del seminario
- **Ejercicios Guiados**: Practica técnicas de regulación paso a paso
- **Modos Especiales**: Quiz, profundización, ejemplos y ejercicios
- **Tema Claro/Oscuro**: Interfaz adaptable a tus preferencias
- **Responsive**: Funciona perfectamente en móvil, tablet y desktop

## 🚀 Instalación

### Prerrequisitos

- Node.js (v16 o superior)
- Una API key de Google Gemini

### Pasos

1. **Clona o descarga el proyecto**

2. **Instala las dependencias**
   ```bash
   cd maestro-dia-1
   npm install
   ```

3. **Configura tu API key**
   
   Crea un archivo `.env` en la raíz del proyecto:
   ```bash
   cp .env.example .env
   ```
   
   Edita `.env` y agrega tu API key:
   ```
   VITE_GEMINI_API_KEY=tu_api_key_aquí
   ```
   
   **¿Cómo obtener una API key?**
   - Ve a [Google AI Studio](https://aistudio.google.com/)
   - Inicia sesión con tu cuenta de Google
   - Haz clic en "Get API Key"
   - Copia la key y pégala en tu archivo `.env`

4. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

5. **Abre tu navegador**
   
   Ve a `http://localhost:5173`

## 📖 Uso

### Chat Principal

- Escribe cualquier pregunta sobre el contenido del Día 1
- Usa los botones de sugerencias para empezar
- Presiona Enter para enviar (Shift+Enter para nueva línea)

### Acciones Rápidas

- **📝 Hazme un quiz**: Pon a prueba tu conocimiento
- **🔬 Profundiza más**: Explora conceptos en detalle
- **💡 Dame un ejemplo**: Obtén ejemplos prácticos
- **🏃 Guíame en un ejercicio**: Practica técnicas guiadas

### Navegación

- **📚 Temas del Día 1**: Explora los 7 módulos del seminario
- **🎯 Ejercicios Prácticos**: Lista de ejercicios disponibles
- **📖 Mis Conversaciones**: Historial de conversaciones
- **❓ Cómo usar esta app**: Guía de uso
- **⚙️ Configuración**: Ajustes y datos

## 🧠 Contenido del Día 1

El Maestro tiene conocimiento completo de:

1. **Neurobiología de la Regulación** - Teoría Polivagal, 3 estados del sistema nervioso
2. **La Ventana de Tolerancia** - Hiperactivación, hipoactivación
3. **Técnicas de Regulación** - Respiración 4-7-8, abrazo de mariposa, orientación 5-4-3-2-1
4. **Las 4 Palancas del Estado** - Fisiología, enfoque, lenguaje, imaginación
5. **Neuroplasticidad** - Cómo cambia el cerebro, regla de Hebb
6. **Recursos Personales** - Kit de emergencia, personas seguras
7. **Rituales de Consolidación** - Rituales matutino y nocturno

## 🛠️ Tecnologías

- **React 18** - Framework de UI
- **Vite** - Build tool y dev server
- **React Router** - Navegación
- **Google Gemini API** - Inteligencia artificial
- **Lucide React** - Iconos
- **CSS Custom Properties** - Theming

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🎨 Personalización

### Colores

Los colores se definen en `src/index.css` usando CSS custom properties:

```css
:root {
  --color-primary: #1e3a5f;      /* Azul profundo */
  --color-accent: #d4a853;        /* Dorado */
  --color-bg: #ffffff;            /* Fondo blanco */
}
```

### Tema Oscuro

El tema oscuro se activa automáticamente con el botón en el header. Los colores se definen en:

```css
[data-theme="dark"] {
  --color-bg: #1a1a1a;
  --color-text: #e9ecef;
  /* ... */
}
```

## 🔒 Privacidad

- Todas las conversaciones se guardan **localmente** en tu navegador (localStorage)
- Tus mensajes se envían a la API de Google Gemini para generar respuestas
- No se almacena información en servidores externos
- Puedes borrar todos tus datos desde Configuración

## 🐛 Solución de Problemas

### La app no carga / Error de API key

1. Verifica que tu archivo `.env` existe y tiene el formato correcto
2. Asegúrate de que la variable se llama `VITE_GEMINI_API_KEY`
3. Reinicia el servidor de desarrollo después de crear/editar `.env`

### El Maestro no responde

1. Verifica tu conexión a internet
2. Revisa que tu API key sea válida
3. Verifica que no hayas excedido la cuota de la API

### Problemas de visualización

1. Limpia la caché del navegador
2. Prueba en modo incógnito
3. Actualiza tu navegador a la última versión

## 📄 Licencia

Este proyecto fue creado para el Seminario Internacional de Inteligencia Energética del Dr. Miguel Ojeda Ríos.

## 🙏 Créditos

- **Contenido**: Dr. Miguel Ojeda Ríos
- **Teoría Polivagal**: Dr. Stephen Porges
- **IA**: Google Gemini
- **Iconos**: Lucide React

---

**¿Preguntas o problemas?** Consulta la sección "Cómo usar esta app" dentro de la aplicación.
