# IECO Catalog

Catálogo web estático para las soluciones digitales de IECO-software. Está construido con HTML, CSS y JavaScript vanilla; no requiere instalación de dependencias.

## Ejecución local

Serví la carpeta raíz con un servidor HTTP local para que el navegador pueda cargar los módulos JavaScript:

```sh
python3 -m http.server 8000
```

Después abrí `http://localhost:8000`.

## Cargar productos

Editá `js/products.js` y agregá objetos al arreglo `products`. No hace falta modificar `js/main.js`:

```js
{
  id: "identificador-unico",
  name: "Nombre del producto",
  category: "educacion",
  description: "Resumen que aparece en el catálogo.",
  longDescription: "Descripción ampliada para la ficha del producto.",
  image: "assets/images/nombre-del-producto.webp",
  imageAlt: "Descripción de la imagen",
  features: ["Funcionalidad confirmada"],
  characteristics: ["Característica confirmada"],
  price: "Precio confirmado",
  inquiryUrl: "https://ejemplo.com/consulta",
  availability: "available"
}
```

`id`, `name`, `category`, `description` y `availability` son los campos principales. `longDescription`, `image`, `imageAlt`, `features`, `characteristics`, `price` e `inquiryUrl` son opcionales. Los estados de disponibilidad admitidos son `available`, `coming-soon` y `unavailable`; si no se informa uno válido, la ficha indica que no está disponible. Sin `inquiryUrl`, no se muestra un enlace de adquisición.

Las categorías se mantienen en el arreglo `categories` del mismo archivo. Para sumar una, agregá un objeto con un `id` estable y un `name`; aparecerá automáticamente en los filtros y en las fichas.
