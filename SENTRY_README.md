# Configuración de Sentry para Microfrontends

Este documento explica cómo se ha implementado Sentry en nuestro sistema de microfrontends.

## Problema

En una arquitectura de microfrontends, tenemos varios desafíos al implementar Sentry:

1. Múltiples instancias de Sentry que se montan/desmontan cuando el usuario cambia de pantalla
2. La función `Sentry.init` es global y no está diseñada para múltiples instancias
3. Necesitamos rastrear errores específicos de cada microfrontend con su propio DSN

## Solución: Module Metadata

Sentry proporciona una solución llamada "Module Metadata" que permite:

1. Que cada microfrontend tenga su propio DSN
2. Que los errores de un microfrontend se envíen al DSN correcto
3. Una única instancia global de Sentry en el host que coordina todos los eventos

## Implementación

### En el Microfrontend (este proyecto)

1. Instalamos los paquetes necesarios:

   ```bash
   npm install --save @sentry/vue @sentry/browser
   npm install --save-dev @sentry/webpack-plugin
   ```

2. Configuramos el plugin de Sentry en `rsbuild.config.ts`:

   ```typescript
   sentryWebpackPlugin({
     moduleMetadata: ({ release }) => ({
       dsn: process.env.VUE_APP_SENTRY_DNS,
       release,
     }),
   }),
   ```

3. Configuramos Sentry en `src/micro/sentry.ts` para usar module metadata:

   ```typescript
   // Integración de moduleMetadata
   moduleMetadataIntegration(),

   // Configurar el beforeSend para incluir metadata del módulo
   beforeSend: (event) => {
     // Lógica para incluir metadata en el evento
     // ...
   },
   ```

### En la Aplicación Host (referencia)

La aplicación host necesita una configuración especial para recibir eventos de todos los microfrontends. Hemos incluido un archivo de referencia `src/micro/sentryHostConfig.ts` que muestra cómo debe configurarse:

1. Usar `makeMultiplexedTransport` para enviar eventos a múltiples DSNs
2. Incluir la integración `moduleMetadataIntegration()`
3. Implementar un `beforeSend` que procese los eventos y los enrute al DSN correcto

## Flujo de trabajo

1. Cuando ocurre un error en un microfrontend, Sentry captura el error
2. El error incluye metadatos del módulo, incluyendo el DSN específico del microfrontend
3. El error se envía a la instancia de Sentry del host
4. El host utiliza el transporte multiplexado para enviar el error al DSN correcto
5. El error aparece en el proyecto Sentry correcto

## ¿Por qué funciona esto?

Esta solución funciona porque:

1. El plugin de Webpack de Sentry incrusta metadatos del módulo en cada chunk de código
2. Cuando ocurre un error, Sentry puede determinar de qué módulo proviene
3. El transporte multiplexado en el host permite enviar el error al DSN correcto

## Referencia

Para más información, consulte la [documentación oficial de Sentry sobre Module Federation](https://docs.sentry.io/platforms/javascript/guides/module-federation/).
