# Un momento con Dios

Aplicación web sencilla, gratuita y sin anuncios, pensada para que cualquier persona pueda acercarse a la Palabra de Dios con pocos botones, texto grande y una interfaz cálida.

## Desarrollo

Requiere Node.js 20 o posterior.

```bash
npm install
npm run dev
```

## Estado de la versión 0.2

- Interfaz adaptable a móviles y pantallas grandes.
- Botones grandes, foco visible y controles accesibles por teclado.
- Compartir con el menú nativo del teléfono o mediante WhatsApp.
- Lectura en voz alta mediante la voz española disponible en el dispositivo (el texto litúrgico se habilitará al confirmar su fuente).
- Estructura PWA con manifiesto y caché básica para recursos de la aplicación.
- Flujo de despliegue a GitHub Pages.
- Donaciones aún deshabilitadas: no se procesa ningún pago.

## Lecturas católicas: requisito antes de publicar

La aplicación debe utilizar las lecturas del calendario litúrgico aplicable en México y una traducción bíblica cuyo titular haya autorizado expresamente la reproducción y distribución digital. Que una página publique una lectura no significa que su licencia permita reutilizarla en esta aplicación. No se rasparán ni copiarán textos protegidos sin permiso.

Mientras se obtiene autorización, la pantalla informa claramente que las lecturas están en preparación. El calendario litúrgico puede integrarse por separado, pero no sustituye el texto autorizado del Evangelio.

## Publicación

El workflow `.github/workflows/deploy.yml` construye y publica la web en GitHub Pages al actualizar `main`. En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions** si no queda activado automáticamente.

URL prevista: https://kelphos-arkana.github.io/Un-momento-con-dios/

## Pendientes

1. Obtener permiso/licencia para los textos litúrgicos y confirmar el calendario de México.
2. Integrar lecturas diarias y referencias bíblicas verificables.
3. Probar la voz en distintos Android y permitir elegir voz/velocidad si hace falta.
4. Definir una opción de donación transparente, segura y voluntaria.
5. Sustituir la ilustración provisional por arte final.
6. Probar instalación, accesibilidad y funcionamiento sin conexión en teléfonos reales.