# Guía de Despliegue: GitHub y Vercel

✅ **El código ya está subido a GitHub**: https://github.com/4ailabs/maestro-neuroplasticidad-antigravity

Sigue estos pasos para desplegar tu aplicación en Vercel.

## 2. Desplegar en Vercel

1.  Ve a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2.  Haz clic en **"Add New..."** -> **"Project"**.
3.  Verás tu repositorio `maestro-neuroplasticidad-antigravity` en la lista "Import Git Repository". Haz clic en **"Import"**.
4.  Vercel detectará automáticamente que es un proyecto Vite y configurará los comandos de build correctamente.

## 3. Configuración Crítica (Environment Variables)

**ESTE PASO ES MUY IMPORTANTE**. Sin esto, la IA no funcionará.

1.  En la pantalla de configuración del proyecto en Vercel, busca la sección **"Environment Variables"**.
2.  Agrega una nueva variable:
    *   **Key**: `VITE_GEMINI_API_KEY`
    *   **Value**: (Pega aquí tu API Key de Google Gemini, la misma que tienes en tu archivo `.env`)
3.  Haz clic en **"Add"**.

## 4. Finalizar

1.  Haz clic en **"Deploy"**.
2.  Espera unos segundos mientras Vercel construye tu aplicación.
3.  ¡Listo! Vercel te dará una URL (ej. `maestro-neuroplasticidad.vercel.app`) donde tu aplicación estará viva y funcionando.

---

### Notas Adicionales

*   **Actualizaciones**: Cada vez que hagas cambios en tu código, solo necesitas hacer:
    ```bash
    git add .
    git commit -m "Descripción de cambios"
    git push
    ```
    Vercel detectará el cambio y actualizará tu sitio automáticamente.
