# Dice Rules App Boilerplate 🎲

Boilerplate funcional para una aplicación de reglas de juego optimizada para móviles, con CMS en Google Sheets, caching en Firestore y Next.js 16.

## 🚀 Instalación

1.  **Instalar dependencias**:
    ```bash
    npm install
    # o
    yarn install
    ```

2.  **Configurar Variables de Entorno**:
    Crea un archivo `.env.local` basado en el siguiente esquema:

    ```env
    # Google Sheets (Service Account)
    GOOGLE_SHEETS_CLIENT_EMAIL="tu-service-account@project.iam.gserviceaccount.com"
    GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
    GOOGLE_SHEET_ID="ID_DE_TU_SPREADSHEET"

    # Firebase Client (Auth)
    NEXT_PUBLIC_FIREBASE_API_KEY="..."
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."

    # Firebase Admin (Firestore Write)
    FIREBASE_PROJECT_ID="..."
    FIREBASE_CLIENT_EMAIL="..."
    FIREBASE_PRIVATE_KEY="..."

    # Seguridad
    REVALIDATION_SECRET="un_secreto_super_seguro"
    ```

## 🛠 Configuración de Google Sheets (CMS)

1.  Crea una Google Sheet con las siguientes columnas (Fila 1 = Cabeceras):
    *   A: **ID** (único)
    *   B: **Título**
    *   C: **Descripción**
    *   D: **Categoría**
    *   E: **Última Actualización**

2.  **Service Account**:
    *   Ve a Google Cloud Console.
    *   Crea una Service Account y descarga el JSON de credenciales.
    *   Habilita la **Google Sheets API**.
    *   Copia el email de la Service Account (`...@...iam.gserviceaccount.com`) y dale acceso de **Editor** (o Lector) en tu Google Sheet (botón "Share").

3.  **Botón de Publicación (Revalidación)**:
    En tu Google Sheet, ve a `Extensiones > Apps Script` y pega este código para crear un botón que actualice la web:

    ```javascript
    function onOpen() {
      const ui = SpreadsheetApp.getUi();
      ui.createMenu('Dice App')
        .addItem('Publicar Cambios', 'triggerRevalidation')
        .addToUi();
    }

    function triggerRevalidation() {
      const url = 'https://tu-dominio.vercel.app/api/revalidate?secret=un_secreto_super_seguro';
      const options = {
        'method' : 'post'
      };
      
      try {
        const response = UrlFetchApp.fetch(url, options);
        SpreadsheetApp.getUi().alert('Éxito: ' + response.getContentText());
      } catch (e) {
        SpreadsheetApp.getUi().alert('Error: ' + e.toString());
      }
    }
    ```

## 🏗 Arquitectura y Flujos

1.  **Lectura Pública**: Los usuarios ven `app/page.tsx` que carga reglas cacheadas (Next.js Data Cache o Firestore).
2.  **Lectura Privada (Preview)**: Los socios entran a `/login`, se autentican con Firebase Auth y ven `/preview`. Esta página consulta directamente a Google Sheets API en tiempo real.
3.  **Publicación**:
    *   Socio edita el Sheet.
    *   Socio presiona "Publicar Cambios" en el menú de Sheets.
    *   Script llama a `/api/revalidate`.
    *   Next.js baja la data fresca, actualiza Firestore (backup/cache) y revalida la cache de la página principal.

## 📦 Despliegue

Ideal para desplegar en **Vercel**:
1.  Push a GitHub.
2.  Importar en Vercel.
3.  Configurar las mismas variables de entorno.
