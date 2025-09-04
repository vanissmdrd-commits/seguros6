# Gestor de Seguros de Coche (PWA + Netlify + Mailgun)

App ligera para gestionar pólizas de coche, con avisos por email **1,5 meses (45 días) antes** del vencimiento vía Mailgun.
Se puede **instalar en tu PC** (PWA), **imprimir informes**, exportar/importar JSON y **cambiar de tema**.

## Campos
- Compañía
- Número de póliza
- Fecha de efecto
- Matrícula
- Riesgo
- Modelo
- Periodicidad (anual o semestral)
- Calcula vencimiento automáticamente (6 o 12 meses).

## Cómo funciona el aviso por email
Al **crear o actualizar** una póliza, el cliente llama a una **Function de Netlify** que envía un email programado en Mailgun con `o:deliverytime` para la fecha de recordatorio (por defecto 45 días antes del vencimiento a las 09:00). No necesitas tener la app abierta para que llegue el correo.

> Nota: Si editas la póliza varias veces, se programarán varios correos. Puedes gestionarlos en el panel de Mailgun si quieres cancelar duplicados.

## Despliegue en Netlify
1. Crea un **nuevo sitio** en Netlify desde este directorio (carpeta interior `seguro-manager`).
2. En **Site settings → Environment variables**, añade:
   - `MAILGUN_API_KEY` = tu API key
   - `MAILGUN_DOMAIN` = tu dominio verificado (p. ej. `mg.tudominio.com`)
   - `MAILGUN_FROM` (opcional) = nombre y remitente, ej: `Avisos <avisos@tudominio.com>`
3. Deploy. Las funciones se publican en `/.netlify/functions/*` automáticamente.

## Uso
1. Abre la app, ve a **Configuración** y pon tu email y los días de antelación (por defecto 45).
2. Crea una póliza. El sistema calculará el **vencimiento** (6 o 12 meses) y programará el **email**.
3. Puedes **reprogramar** un aviso con el botón “Reprogramar email” en la tabla.
4. Imprime un informe con el botón 🖨️ (usa el estilo de impresión).

## Instalación en PC (PWA)
- Pulsa el botón **Instalar** (⬇️) o usa el menú del navegador “Instalar app”.

## Estructura
```
seguro-manager/
  assets/
    app.js
    styles.css
    icon-192.png
    icon-512.png
  netlify/
    functions/
      sendReminder.js
  index.html
  manifest.webmanifest
  sw.js
  netlify.toml
  README.md
```

## Notas de seguridad
- **No expongas** la API key de Mailgun en el frontend. Está solo en la función serverless.
- Los datos de tus pólizas se guardan en **localStorage** del navegador (solo en tu equipo).

## Custom
- Cambia el número de días por defecto editando `#leadDays` en la UI.
- Estilos: `assets/styles.css` (usa variables CSS y modo claro/oscuro).
