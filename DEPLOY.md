# Guía de Despliegue: GitHub y Vercel

Sigue estos pasos para subir tu aplicación a internet.

## 1. Subir a GitHub

Ya he inicializado el repositorio local por ti. Ahora necesitas conectarlo a GitHub.

1.  Ve a [github.com/new](https://github.com/new) e inicia sesión.
2.  Crea un nuevo repositorio llamado `maestro-neuroplasticidad` (o el nombre que prefieras).
3.  **No** marques ninguna casilla (README, .gitignore, license) ya que ya tenemos esos archivos.
4.  Copia los comandos que aparecen bajo el título **"…or push an existing repository from the command line"**. Deberían verse así:

    ```bash
    git remote add origin https://github.com/TU_USUARIO/maestro-neuroplasticidad.git
    git branch -M main
    git push -u origin main
    ```

5.  Ejecuta esos comandos en tu terminal (puedes abrir una nueva terminal en tu editor o usar la que tienes).

## 2. Desplegar en Vercel

1.  Ve a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2.  Haz clic en **"Add New..."** -> **"Project"**.
3.  Verás tu repositorio `maestro-neuroplasticidad` en la lista "Import Git Repository". Haz clic en **"Import"**.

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
