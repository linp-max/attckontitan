# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Formulario de contacto

El formulario envía mensajes mediante un POST HTML nativo a Netlify Forms. El formulario está registrado en `index.html` para que Netlify lo detecte durante la compilación, y el formulario React usa el mismo nombre (`contact`) y un campo honeypot para reducir el spam. Tras un envío aceptado, Netlify regresa a la página y muestra una tarjeta de confirmación con una imagen; las imágenes se rotan por navegador y la confirmación no aparece al visitar manualmente la URL. Los envíos se consultan en la sección **Forms** del sitio en Netlify. Las notificaciones por correo se configuran allí por separado.

La recepción real funciona en el sitio desplegado en Netlify; el servidor local de Vite no procesa envíos de Netlify Forms.
