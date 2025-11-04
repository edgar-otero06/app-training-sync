# app-alegra-template

Template moderno para aplicaciones Vue.js con arquitectura de microfrontends, integrado con el sistema de diseño Smile UI de Alegra.

## 🚀 Stack Tecnológico

### 🎯 Framework Principal

- **Vue 3** - Framework progresivo con Composition API
- **TypeScript** - Tipado estático para mayor robustez

### 🛠️ Build Tools

- **RSBuild** - Bundler moderno basado en Rspack
- **PostCSS + SASS** - Procesamiento de estilos

### 🏗️ Arquitectura de Microfrontends

- **Module Federation** - Compartir código entre aplicaciones
- **Exposes**: `./microfront` - Punto de entrada del microfrontend
- **Remotes**: Integración con `app_alegra_commons`

### 🎨 UI & Styling

- **Tailwind CSS** - Framework de utilidades CSS
- **Smile UI** - Sistema de diseño de Alegra
- **Tabler Icons** - Librería de iconos vectoriales

### 🗂️ State & Routing

- **Pinia** - Store reactivo para Vue 3
- **Vue Router** - Enrutamiento SPA

### 🌍 Internacionalización

- **Sistema i18n personalizado** - Soporte para inglés y español
- **Múltiples locales** - AR, CO, CR, DO, ES, MX, PA, PE, etc

### 📊 Monitoreo

- **Sentry** - Monitoreo de errores por ambiente

## 🚦 Instalación

```bash
npm install
npm run dev             # Desarrollo en dev.alegra.com:1026
npm run build           # Build para producción
```

### Variables de Entorno

```bash
VUE_APP_ENVIROMENT="local"
VUE_APP_DOMAIN="http://dev.alegra.com:1026/"
```

## 🏗️ Estructura del Proyecto

```
src/micro/              # Microfrontend
├── components/         # Componentes Vue
├── languages/          # Traducciones (en/es + locales)
├── router/             # Configuración de rutas
├── views/              # Páginas principales
└── mount.ts            # Punto de entrada
```

## 🎯 Características

- ✅ **Microfrontend Ready** - Module Federation integrado
- ✅ **TypeScript Support** - Tipado estático
- ✅ **Design System** - Smile UI de Alegra
- ✅ **Multi-language** - i18n para múltiples países
- ✅ **Modern Build** - RSBuild/Rspack ultrarrápido

## 🎨 Desarrollo con Smile UI

```vue
<template>
  <SButton :icon-left="IconHome">Botón</SButton>
  <SIcon :icon="IconHome" />
</template>

<script setup>
import { SButton, SIcon } from '@alegradev/smile-ui-next'
import { IconHome } from '@/micro/components/icons'
</script>
```

### Agregar nuevos iconos

1. Buscar el icono en [Tabler Icons](https://tabler-icons.io/)
2. Agregarlo en `src/micro/components/icons.ts`:

```typescript
import IconHome from '@tabler/smile-icons/IconHome'
export { IconHome }
```

---

Template diseñado para proyectos de Alegra con arquitectura de microfrontends. 🚀
