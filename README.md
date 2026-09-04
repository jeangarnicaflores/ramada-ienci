# Ramada IenCI

Landing page estatica para la ramada de Computacion e Informatica UCN. Esta construida con HTML, CSS y JavaScript vanilla, por lo que no necesita instalar dependencias ni ejecutar un proceso de compilacion.

## Ejecutar localmente

La forma mas simple es abrir `index.html` en un navegador. Para una previsualizacion mas parecida al despliegue final, usa un servidor local:

1. Abre esta carpeta en Visual Studio Code.
2. Instala la extension **Live Server** si aun no la tienes.
3. Haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

El sitio se abrira normalmente en `http://127.0.0.1:5500` o un puerto similar.

Como alternativa, si tienes Python instalado, desde esta carpeta ejecuta:

```powershell
python -m http.server 8000
```

Luego visita `http://localhost:8000` en el navegador. Para detenerlo, presiona `Ctrl + C` en la terminal.

## Personalizar productos

Las 10 tarjetas de ejemplo estan en `index.html`. Cada una tiene comentarios que senalan que reemplazar:

- Guarda las fotos en `assets/images/`, por ejemplo `assets/images/imagen1.jpg`.
- Actualiza en cada tarjeta la ruta `src`, el nombre, la descripcion y el precio.
- Reemplaza `assets/menu.pdf` por el PDF definitivo del menu, conservando ese nombre y ubicacion.

Las tarjetas incluyen un boton `-` para quitarlas temporalmente y un boton `+ Agregar producto` para crear una tarjeta de prueba. Estos cambios solo existen mientras la pagina esta abierta y se reinician al recargar.

## Desplegar en Netlify

No se requiere configuracion adicional:

1. Sube este repositorio a GitHub, GitLab o Bitbucket.
2. En Netlify, selecciona **Add new site** y conecta el repositorio.
3. Deja vacios los campos de comando de build y directorio de publicacion.
4. Publica el sitio.

Netlify servira `index.html` desde la raiz automaticamente.

## Estructura

```text
.
|-- index.html
|-- css/
|   `-- styles.css
|-- js/
|   `-- script.js
`-- assets/
    |-- menu.pdf
    `-- images/
        `-- placeholder-producto.svg
```
