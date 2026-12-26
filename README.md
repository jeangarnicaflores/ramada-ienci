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

Las tarjetas del menú están en `index.html`. Para agregar un producto, copia un `<article class="product-card">` completo y cambia:

- La imagen: guárdala en `assets/images/` y actualiza la ruta `src`.
- El nombre (`h4`), la descripción (`p`, opcional) y el precio (`.price`).

Usa imágenes livianas: formato `.webp` y unos 800 px de ancho (idealmente menos de 100 KB cada una). La página se abre desde el celular, muchas veces con mala señal.

## Datos de pago

Los datos de transferencia (banco, tipo de cuenta, titular y RUT) están vacíos a propósito en el bloque `payment-details` de `index.html`. Complétalos con la cuenta que se use en cada ramada y vacíalos de nuevo cuando termine: el sitio es público.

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
    `-- images/
        |-- favicon.png
        |-- logo-ceal.webp
        |-- placeholder-producto.svg
        `-- (fotos de productos en .webp)
```
