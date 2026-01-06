# Guía de Despliegue (Deployment) - Next.js en Vercel

La forma más fácil y recomendada de desplegar una aplicación Next.js es utilizando **Vercel** (los creadores de Next.js). Es gratuito para proyectos personales y se integra perfectamente con GitHub.

## Requisitos Previos

1.  Tener una cuenta en [GitHub](https://github.com/).
2.  Tener una cuenta en [Vercel](https://vercel.com/) (puedes iniciar sesión con tu cuenta de GitHub).
3.  Tu código debe estar subido a un repositorio de GitHub (asegúrate de que el `.gitignore` esté presente para no subir tus claves secretas).

---

## Pasos para Desplegar

### 1. Subir tu código a GitHub
Si aún no lo has hecho:
1.  Crea un nuevo repositorio en GitHub.
2.  En tu terminal (en la carpeta del proyecto):
    ```bash
    git init
    git add .
    git commit -m "Primer commit: aplicación lista"
    git branch -M main
    git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
    git push -u origin main
    ```

### 2. Importar el proyecto en Vercel
1.  Ve al [Dashboard de Vercel](https://vercel.com/dashboard).
2.  Haz clic en el botón **"Add New..."** y selecciona **"Project"**.
3.  Verás una lista de tus repositorios de GitHub. Busca el de tu aplicación y haz clic en **"Import"**.

### 3. Configurar el Proyecto
Vercel detectará automáticamente que es un proyecto Next.js.
- **Project Name**: Puedes dejar el nombre por defecto o cambiarlo.
- **Framework Preset**: Debería decir `Next.js`.
- **Root Directory**: `./` (déjalo como está).

### 4. ⚠️ IMPORTANTE: Variables de Entorno
Esta es la parte crítica para que tu base de datos y autenticación funcionen.

1.  Despliega la sección **"Environment Variables"**.
2.  Debes copiar **TODAS** las variables que tienes en tu archivo `.env.local` y pegarlas aquí una por una.
    *   Por ejemplo, si tienes `NEXT_PUBLIC_FIREBASE_API_KEY=xyz`, en Vercel pones:
        *   **Name**: `NEXT_PUBLIC_FIREBASE_API_KEY`
        *   **Value**: `xyz`
3.  Repite esto para cada línea de tu archivo `.env.local`.

### 5. Desplegar
1.  Haz clic en **"Deploy"**.
2.  Espera unos minutos mientras Vercel construye tu aplicación.
3.  ¡Listo! Verás una pantalla de felicitaciones con el link a tu aplicación en vivo (ej: `culeke.vercel.app`).

---

## Actualizaciones Futuras
Cada vez que hagas un cambio en tu código y lo subas a GitHub (`git push`), Vercel detectará el cambio y **automáticamente** desplegará la nueva versión por ti.
