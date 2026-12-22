# ELARCA

App para iglesias y organizaciones: cuentas, permisos por rol y cambios en tiempo real.

- **GitHub** guarda el código, crea la APK y publica la página web.
- **Firebase** guarda las cuentas y los datos.
- **Cloudflare** (`elarca-avisos`) envía las notificaciones y permite entrar con el número de teléfono.

La guía completa de instalación y uso está en el PDF que acompaña a este proyecto.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa |
| `versiculos.js` | Los 365 versículos del día |
| `firebase.js` | Librería de Firebase, ya preparada |
| `firebase-config.js` | Datos públicos de Firebase, dominio y servidor de avisos |
| `google-services.json` | Datos públicos de Firebase para Android |
| `sw.js` | Notificaciones en iPhone y ordenador |
| `descargar.html` | Página para descargar la app |
| `manifest.webmanifest`, `icono-*.png` | Nombre e iconos |
| `firestore.rules` | Reglas de seguridad. Se pegan en Firebase > Firestore > Reglas |
| `.github/workflows/apk.yml` | Crea la APK y publica la web en cada cambio |

## Nunca subas aquí

- `ANDROID_KEYSTORE-PRIVADO.txt` (va en el secreto `ANDROID_KEYSTORE`)
- La clave privada `.json` de Firebase (va en el secreto `CUENTA_SERVICIO` de Cloudflare)

## Para otra organización

Usa un repositorio, un proyecto de Firebase y un servidor de Cloudflare propios para cada una.
Cambia `firebase-config.js`, `google-services.json`, `CONTENIDO_INICIAL` y `ENLACES_INICIALES` en `index.html`, el correo interno de `correoInterno()` y las primeras líneas del servidor de Cloudflare.
En **Settings > Secrets and variables > Actions > Variables** puedes poner `APP_NAME` y `APP_ID`, y subir un `logo.png` cuadrado como icono.

## Licencias

- Versículos: Versión Biblia Libre, © Jonathan Gallagher y Shelly Barrios de Avila, licencia CC BY-SA 4.0.
- Firebase JS SDK: licencia Apache 2.0.
