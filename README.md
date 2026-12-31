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
- Textos de lectura incorporados: Marcos 1–16, Mateo 1–28 y Lucas 1–16 (2,507 versículos), con adaptación propia al español actual basada en la Biblia histórica de Scío.
- Lectura en voz alta mediante la voz española disponible en el dispositivo.
- Estructura PWA con manifiesto y caché básica para recursos de la aplicación.
- Flujo de despliegue a GitHub Pages.
- Donaciones aún deshabilitadas: no se procesa ningún pago.

## Texto bíblico y criterios editoriales

Las lecturas integradas son Marcos 1–16, Mateo 1–28 y Lucas 1–16. Se tomó como referencia la traducción católica histórica de Felipe Scío de San Miguel (1790–1793), cuyo texto original es de dominio público por la antigüedad de la obra y la muerte del traductor en 1796. La redacción mostrada en la aplicación es una adaptación propia al español actual: no debe presentarse como cita literal ni como una traducción oficial contemporánea.

La adaptación busca conservar el sentido del texto, modernizar vocabulario y sintaxis, y facilitar la lectura en pantalla y en voz alta. Antes de ampliar el corpus, se debe cotejar cada pasaje con un ejemplar histórico de dominio público y revisar cuidadosamente la fidelidad bíblica. Las transcripciones, notas, correcciones y ediciones digitales modernas pueden tener condiciones propias, aunque la obra original sea de dominio público.

La aplicación presenta por ahora una selección de lectura bíblica y no el leccionario litúrgico oficial de México. Para ofrecer el Evangelio correspondiente a cada día litúrgico será necesario integrar y verificar ese calendario por separado.

## Publicación

El workflow `.github/workflows/deploy.yml` construye y publica la web en GitHub Pages al actualizar `main`. En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions** si no queda activado automáticamente.

URL prevista: https://kelphos-arkana.github.io/Un-momento-con-dios/

## Pendientes

1. Revisar y cotejar los capítulos incorporados versículo por versículo con el ejemplar histórico y validar la adaptación.
2. Continuar incorporando los demás capítulos y Evangelios con el mismo criterio editorial.
3. Decidir si más adelante se solicitará autorización para ofrecer el leccionario litúrgico oficial de México.
4. Probar la voz en distintos Android y permitir elegir voz/velocidad si hace falta.
5. Definir una opción de donación transparente, segura y voluntaria.
6. Sustituir la ilustración provisional por arte final.
7. Probar instalación, accesibilidad y funcionamiento sin conexión en teléfonos reales.

## Estado del contenido bíblico
- Marcos 1–16 y Mateo 1–28 ya están incorporados.
- Lucas 1–16 ya está incorporado.
- Pendientes de adaptación: Lucas 17–24 y Juan 1–21.
- La fuente histórica de referencia identificada para el trabajo es la Biblia de Scío. La versión web consultada sirve para localizar y contrastar pasajes, pero no se asumirá que la transcripción o la base de datos de un sitio moderno tiene licencia libre.
- No se publicará como texto bíblico una paráfrasis incompleta ni se marcará como capítulo completo hasta verificar todos sus versículos, su numeración y su sentido.
- Cada capítulo nuevo debe incluir: título de secciones, versículos numerados, redacción clara para lectores mexicanos, texto apto para lectura en voz alta y referencia explícita a la fuente histórica y a la adaptación.

### Contenido disponible
- Evangelio según san Marcos: capítulos 1 al 16 completos (678 versículos).
- Evangelio según san Mateo: capítulos 1 al 28 completos (1,071 versículos).
- Evangelio según san Lucas: capítulos 1 al 14 incorporados (695 versículos).
- Total integrado: 2,507 versículos.
- Pendientes: Lucas 17–24 y Juan 1–21.
- El capítulo 16 conserva el final largo tradicional (versículos 9–20), identificado expresamente en la ficha del capítulo.
- La adaptación debe seguir cotejándose con la edición histórica antes de considerarse revisión editorial definitiva.
