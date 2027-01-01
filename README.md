# Generador de QR de Contacto — APKito

Pasa nombre, teléfono, correo y empresa a una vCard en QR: quien lo escanea guarda el contacto al instante.

Generador de QR de Contacto APKito: convierte tus datos en un QR con vCard 3.0 para que te guarden en la agenda con un escaneo. Sin internet ni anuncios.

- **Versión:** 1.0.0 (versionCode 1)
- **Paquete:** `com.apkito.contactqr`
- **Android mínimo:** 7.0 (API 24) · objetivo Android 15 (API 35)
- **Licencia:** MIT
- **Web:** https://apkito.com/apk/generador-de-qr-de-contacto/

## Cómo instalar
1. Descarga `apkito-contactqr-1.0.0.apk` desde la sección **Releases**.
2. En Android, permite instalar apps de origen desconocido cuando el sistema lo pida.
3. Abre la aplicación. Funciona sin cuenta y sin conexión a internet.

## Privacidad
Todo el procesamiento ocurre en el dispositivo. La app no tiene anuncios ni SDK de terceros y no envía datos a servidores.

## Compilar desde el código fuente
Proyecto sin AndroidX: compila con `javac` + `d8` + `aapt2` (build-tools 35) con `minSdk 24`.
