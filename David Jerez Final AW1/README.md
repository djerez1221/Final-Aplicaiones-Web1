# Casaca 10 - Remeras de fútbol

Trabajo final de Aplicaciones Web 1 (IES Siglo 21).
Alumno: David Gabriel Jerez. Profesor: Andrés Senn.

Para el final armé la página de una tienda de remeras de fútbol que inventé, Casaca 10. Tiene un catálogo con filtros, un carrito y un formulario de contacto. Los pedidos y las consultas llegan por WhatsApp.

## Páginas

El sitio tiene tres páginas:

- `index.html` es la presentación de la tienda, con la portada, quiénes somos y las ventajas de comprar ahí.
- `catalogo.html` muestra las remeras que se cargan desde un JSON, los filtros, el carrito y el formulario para terminar el pedido.
- `contacto.html` tiene el formulario de consultas y un mapa con la dirección del local.

## Cómo ejecutarlo

Primero hay que instalar las dependencias (solo la primera vez):

```
pnpm install
```

Después se levanta el servidor, igual que en clase:

```
pnpm dev
```

Se abre el navegador con el sitio. Si abrís el `index.html` con doble clic el catálogo no carga, porque el `fetch` del JSON y los módulos de JavaScript necesitan un servidor.

## Estructura de carpetas

```
index.html
catalogo.html
contacto.html
package.json
README.md
recursos/
    datos/
        productos.json      Las 12 remeras de la tienda
    estilos/
        index.css           Estilos de las 3 páginas
    imagenes/               Logo, portada y fotos de las 12 remeras
    js/
        config.js           Constantes: ruta del JSON, clave del carrito y número de WhatsApp
        productos.js        obtenerDatos(url): fetch con try/catch
        funciones.js        Dibuja el catálogo y el carrito, y filtra las remeras
        almacenamiento.js   Lee y guarda en el localStorage
        carrito.js          Agregar, quitar, vaciar, contar unidades y calcular el total
        validacion.js       Validaciones de los formularios
        whatsapp.js         Arma los mensajes y abre WhatsApp
        menu.js             Menú desplegable en celular
        contador.js         Número del carrito en el menú (inicio y contacto)
        catalogo.js         Archivo principal de catalogo.html
        contacto.js         Archivo principal de contacto.html
```

## Qué hace

Las remeras se cargan desde `productos.json` con `fetch` y `async/await`. Si el archivo no carga, aparece un mensaje de error en lugar del catálogo.

Se pueden filtrar por nombre, liga, tipo (local, visitante o alternativa), talle y precio máximo. Con "Limpiar" vuelven a aparecer todas.

En cada remera elegís el talle y la agregás al carrito. Después podés quitar una o vaciarlo entero. El carrito se guarda en el `localStorage`, así que no se pierde si recargás o cambiás de página, y el número de remeras se ve en el menú de las tres páginas.

Al tocar "Finalizar compra" se abre un `<dialog>` donde se piden el nombre, el teléfono, la forma de entrega y la dirección. Lo valido con JavaScript y, si algo está mal, el error aparece debajo del campo. Si está todo bien se abre WhatsApp con el pedido armado, sale un mensaje de confirmación y el carrito queda vacío.

El formulario de contacto funciona parecido: valida los datos, manda la consulta por WhatsApp y muestra un mensaje de agradecimiento.

El diseño es mobile first, con media queries para tablet y escritorio, y las clases están nombradas con BEM.

## Imágenes

Las fotos de las camisetas son de las tiendas adidas Argentina, Nike, Solo Deportes y República de Alberdi, y las uso solo con fines educativos. El logo de Casaca 10 lo hice yo.

La foto de la portada es del Estadio Mario Alberto Kempes, tomada por Alepizarro32. La saqué de [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Estadio_Mario_Alberto_Kempes_en_el_entretiempo_de_Belgrano_-_River.jpg) y tiene licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Temas de la materia que usé

- HTML semántico y atributos ARIA
- CSS con variables, flexbox, BEM y media queries
- Eventos con `addEventListener` y `preventDefault`
- Módulos de JavaScript (`import` / `export`)
- JSON y `fetch` con `try/catch`
- `localStorage` con `JSON.stringify` y `JSON.parse`
- Validación de formularios con HTML y JavaScript, y `FormData`
- Ventanas con `<dialog>` y `showModal()`
