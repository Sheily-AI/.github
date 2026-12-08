# SHEILY-AI · interfaz web

Este repositorio contiene el frontend estático de GitHub Pages de SHEILY. La
interfaz está en `index.html`; `assets/site.js` mantiene el estado y las
interacciones, mientras que los módulos separados implementan transporte,
protecciones de página, resultados, cargas y exportación de memoria.

## Cómo se conecta

- La página compone las vistas de conversación, historial, documentos,
  memoria, aprendizaje, estado del sistema, administración, ajustes y
  custodia privada.
- `assets/pages-live-transport.js` adapta las llamadas de la interfaz al
  backend remoto. Solo actúa en el origen de Pages configurado en el código,
  traduce las rutas de salud a aliases del bridge y permite una lista
  restringida de endpoints. Las demás llamadas privadas se rechazan.
- El login envía el token al backend por HTTPS; la sesión puente se mantiene
  en memoria JavaScript y se envía en una cabecera, no en la URL ni en
  almacenamiento persistente del navegador. Los eventos de turnos se reciben
  por `fetch`/SSE para poder incluir esa cabecera.
- El frontend no implementa por sí mismo el motor de conversación, el
  almacenamiento canónico ni la autorización del servidor: depende del
  servicio remoto configurado.
- `profile/catalog.json` y `scripts/generate_profile.py` mantienen una sección
  generada del perfil de la organización a partir de metadatos de GitHub. El
  script permite comprobar diferencias con `--check`.

## Desarrollo

Se puede servir el árbol como contenido estático, por ejemplo:

```bash
python3 -m http.server 8000
```

La ruta de transporte en vivo está deliberadamente ligada al origen publicado;
un preview local no equivale a una conexión funcional con el backend. Los
workflows y `tests/` contienen las comprobaciones de CI para los scripts y el
transporte de Pages.
