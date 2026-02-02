# Auto Inventory Pro

Sistema de gestión de inventario para talleres de autos.

## 🚀 Deploy en GitHub Pages

Este proyecto está configurado para deploy automático en GitHub Pages.

### Configuración inicial (una sola vez)

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. En "Build and deployment", selecciona **GitHub Actions**

### Deploy automático

El deploy se ejecuta automáticamente cuando:
- Haces push a la rama `main`
- Ejecutas manualmente el workflow desde la pestaña "Actions"

### URL del sitio

Una vez desplegado, tu sitio estará disponible en:
```
https://TU-USUARIO.github.io/auto-inventory-pro-main/
```

## 💻 Desarrollo local

### Requisitos
- Node.js v18+ (recomendado v20)
- npm o bun

### Instalación

```sh
# Clonar el repositorio
git clone <YOUR_GIT_URL>
cd auto-inventory-pro-main

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo en puerto 8080 |
| `npm run build` | Genera build de producción |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Ejecuta ESLint |
| `npm run test` | Ejecuta tests |

## 🛠️ Tecnologías

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **shadcn/ui** - Componentes UI
- **React Query** - Manejo de estado del servidor
- **Vitest** - Testing

## 📁 Estructura del proyecto

```
src/
├── components/     # Componentes React
│   └── ui/        # Componentes de shadcn/ui
├── hooks/         # Custom hooks
├── lib/           # Utilidades
├── pages/         # Páginas de la aplicación
├── test/          # Tests
└── types/         # Tipos TypeScript
```

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
