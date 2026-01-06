# Plan de Implementación: Dice Rules App

Este plan detalla la estructura y los componentes necesarios para la aplicación de reglas de juego de dados, utilizando Next.js 16, Firebase y Google Sheets.

## 1. Estructura de Archivos

```
/
├── package.json          # Dependencias (Next.js 16, Firebase, Google APIs)
├── tsconfig.json         # Configuración TypeScript
├── tailwind.config.ts    # Configuración Tailwind
├── .env.local.example    # Variables de entorno (Firebase, Google Credentials)
├── app/
│   ├── globals.css       # Estilos globales
│   ├── layout.tsx        # Layout principal (Auth Provider wrapper)
│   ├── page.tsx          # Página pública (Lista de Reglas)
│   ├── login/
│   │   └── page.tsx      # Página de login para socios
│   ├── preview/
│   │   └── page.tsx      # Página protegida (Vista previa de datos frescos)
│   └── api/
│       └── revalidate/
│           └── route.ts  # Webhook para revalidación desde Google Sheets
├── components/
│   ├── RuleList.tsx      # Componente principal con búsqueda y filtros
│   ├── RuleCard.tsx      # Tarjeta individual de regla
│   ├── Navbar.tsx        # Navegación y Auth Status
│   └── AuthGuard.tsx     # HOC/Wrapper para protección de rutas
├── lib/
│   ├── firebase.ts       # Inicialización de Firebase (Client & Admin si necesario)
│   ├── googleSheets.ts   # Servicio para leer Google Sheets
│   └── utils.ts          # Utilidades (cn, formats)
└── README.md             # Instrucciones de setup y conexión con Sheets
```

## 2. Tecnologías Clave

-   **Next.js 16 App Router**: Server Components por defecto.
-   **Tailwind CSS**: Estilizado utility-first.
-   **Firebase Auth**: Autenticación simple.
-   **Firebase Firestore**: Capa de caché (opcional, si usamos revalidación de Next.js cache como caché primario, Firestore puede actuar como persistencia sincronizada o simplemente usamos el Data Cache de Next.js con Google Sheets como source of truth. *Nota: El usuario pidió Firestore para cachear, así que sincronizaremos Sheets -> Firestore -> App o Sheets -> App (cacheado)*.
    -   *Estrategia refinada*: Google Sheets es el CMS. La app lee de Sheets. Para rendimiento, Next.js cachea la respuesta. "Revalidación bajo demanda" refresca este caché. Firestore se pidió para "cachear reglas", tal vez para evitar rate limits de Google Sheets API o para persistencia más robusta. Implementaremos un flujo: App lee de Firestore. Un Webhook (trigger desde Sheets o manual) lee Sheets y actualiza Firestore + Revalida Next.js Cache.
    -   *Alternativa más simple solicitada*: "integración API Google Sheets... app debe leer los datos". Si usamos Firestore como caché intermedio:
        1.  Edición en Sheet -> Script en Sheet llama API Revalidate -> API lee Sheet -> Guarda en Firestore -> Revalida Path.
        2.  App lee de Firestore (lectura rápida).
        Esto cumple con "Firestore para cachear" y "Google Sheets como CMS".

## 3. Pasos de Implementación

1.  Crear configuraciones base (`package.json`, `tailwind`, etc).
2.  Configurar Servicios (`lib/firebase`, `lib/googleSheets`).
3.  Crear API Route de Sincronización/Revalidación.
4.  Componentes UI (Review con diseño "móvil-primero" y "clean").
5.  Autenticación.

## 4. Instrucciones para Google Sheets

Se proveerá un script de Google Apps Script para conectar el botón de "Publicar/Actualizar" en el Sheet con nuestra API de revalidación.
