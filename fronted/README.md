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

El formulario envía los mensajes mediante un POST HTML nativo a [FormSubmit](https://formsubmit.co/) para evitar el timeout de la petición AJAX. El CAPTCHA está desactivado y se incluye un campo honeypot oculto para reducir envíos automatizados; esto puede aumentar el spam. Después de enviarlo, FormSubmit regresa al sitio y muestra una tarjeta de confirmación con una imagen; esta solo aparece si la sesión acaba de iniciar un envío. Las imágenes se rotan en orden por navegador en cada envío exitoso. Abrir manualmente la URL de retorno no muestra un éxito falso. Hay un correo destinatario predeterminado en `src/App.jsx`; se puede reemplazar con `VITE_FORMSUBMIT_EMAIL` en `fronted/.env` o en Netlify. Las variables `VITE_*` se incluyen en el JavaScript público del sitio.

```env
VITE_FORMSUBMIT_EMAIL=tu-correo@ejemplo.com
```

Después de crear o cambiar `.env`, reinicia `npm run dev` para que Vite cargue la variable. Al enviar el primer mensaje, FormSubmit solicitará verificar el correo destinatario; confirma ese mensaje para activar los envíos. En producción, configura la misma variable en el entorno de despliegue y vuelve a compilar la aplicación.
