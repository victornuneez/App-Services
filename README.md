# App-Services | ServiYA!

Sitio web estático de aprendizaje que simula un catálogo de proveedores de servicios locales en Paraguay. Permite explorar recursos por categoría, consultar detalles y validar un formulario de registro demostrativo.

[URL de la demo en GitHub Pages](https://victornuneez.github.io/App-Services/) (disponibilidad sujeta al estado del despliegue).

**Alcance:** los perfiles, precios, calificaciones y reseñas del catálogo son datos de ejemplo sin verificación. No se realizan contrataciones ni registros reales.

## Funcionalidades

- Portada con hasta tres proveedores destacados con rating igual o superior a 4.
- Listado de proveedores con búsqueda por nombre o categoría y estados de carga, error y resultados vacíos.
- Detalle con descripción, zonas de cobertura, métodos de pago y precio estimado.
- Enlace de WhatsApp condicionado a que exista un teléfono con formato válido; en los datos actuales no hay contactos habilitados.
- Formulario demostrativo con validación de campos obligatorios y teléfono, sin envío ni persistencia.
- Navegación y pie de página reutilizados en las cuatro páginas.

## Tecnologías

| Tecnología | Responsabilidad |
| --- | --- |
| HTML5 | Estructura de las páginas y formularios |
| CSS3 | Variables, estilos por página y diseño adaptable |
| JavaScript puro | Renderizado de tarjetas, búsqueda, validación y eventos |
| Fetch API | Lectura de JSON y componentes HTML |
| JSON | Catálogo estático |
| GitHub Pages | Alojamiento estático previsto para la demo |

## Arquitectura

```mermaid
flowchart TD
    U[Usuario] --> H[Paginas HTML y CSS]
    H --> J[JavaScript]
    J -->|Fetch| D[Catálogo JSON]
    J -->|Fetch| C[Navbar y footer HTML]
    J --> V[Validación local del formulario]
```

No utiliza un servidor de aplicaciones ni una base de datos. Los archivos estáticos se sirven mediante HTTP y la lógica se ejecuta en el navegador.

## Estructura

```text
App-Services/
├── index.html
├── providers.html
├── detail-provider.html
├── register.html
├── components/
│   ├── navbar.html
│   └── footer.html
├── css/
│   ├── global.css
│   ├── home.css
│   ├── providers.css
│   ├── detail.css
│   └── register.css
├── js/
│   ├── main.js
│   ├── providers.js
│   ├── detail.js
│   └── register.js
├── data/providers.json
├── images/logo-serviYA.png
├── CHANGELOG.md
└── README.md
```

## Responsabilidades de JavaScript

| Archivo | Responsabilidad |
| --- | --- |
| main.js | Carga componentes compartidos, renderiza tarjetas, escapa datos dinámicos y carga destacados únicamente en inicio. |
| providers.js | Consulta el catálogo, filtra por nombre o categoría y muestra estados de interfaz. |
| detail.js | Lee el identificador de la URL, busca el proveedor y renderiza su información. Controla errores y contactos no disponibles. |
| register.js | Valida el formulario localmente e informa que no se envió ni guardó información. |

## Modelo de datos

El catálogo contiene diez registros de ejemplo en data/providers.json. Cada registro incluye id, name, service, rating, reviews, location, zones, payments, price_estimate, phone y description.

El detalle utiliza la ruta detail-provider.html?id=1, donde id identifica un proveedor del JSON. Los teléfonos se mantienen en null mientras no existan contactos autorizados y verificados. Un teléfono configurado debe incluir el código de país para generar correctamente un enlace wa.me.

## Instalación y ejecución

No requiere dependencias de frontend ni compilación. Clonar el repositorio:

```bash
git clone https://github.com/victornuneez/App-Services.git
cd App-Services
```

Iniciar un servidor de archivos estáticos con Python 3:

```bash
python -m http.server 5500
```

Abrir http://localhost:5500. También puede utilizarse Live Server en VS Code o npx serve . con Node.js.

No abrir el HTML directamente con file://, porque Fetch necesita cargar archivos mediante HTTP.

## GitHub Pages

Para publicar el sitio estático, seleccionar en Settings > Pages la rama main y la carpeta /(root). El enlace de demo indicado al inicio corresponde a la URL del repositorio. No requiere una etapa de build.

## Pruebas de usabilidad

El [CHANGELOG](CHANGELOG.md) documenta cinco pruebas con personas, sus observaciones y los cambios realizados en la portada, detalle, formulario y navegación. Se conserva como registro histórico del proceso de mejora.

## Mejoras Lighthouse aplicadas

### Mejora #1 — SEO: Meta description

**Problema detectado:** Lighthouse reportó ausencia de meta description, lo que afecta el posicionamiento en buscadores.

**Solución aplicada** en `providers.html`:
```html
<meta name="description" content="Catálogo demostrativo de proveedores de servicios locales en Paraguay.">
```

**Resultado documentado:** se incorporó la descripción de página. No se presenta una medición actual de Lighthouse.

---

### Mejora #2 — Accesibilidad: Label asociado al buscador

**Problema detectado:** El input de búsqueda no tenía un `<label>` asociado, lo que impedía que lectores de pantalla identificaran correctamente el campo.

**Solución aplicada** en `providers.html`:
```html
<!-- Label asociado al buscador -->
<label for="search-input" class="visually-hidden">
  Buscar proveedor por categoria o nombre
</label>
<input type="text" id="search-input" placeholder="Buscar">

<!-- aria-live notifica a lectores de pantalla cuando cambian los resultados -->
<div id="providers-list" class="cards" aria-live="polite"></div>
```

**Resultado documentado:** se añadió una etiqueta asociada al campo y una región aria-live. No se presenta una medición actual de Lighthouse.

---


## Comprobaciones manuales

1. Abrir la portada y comprobar que aparecen hasta tres destacados.
2. Buscar proveedores por nombre y categoría; probar una búsqueda sin resultados.
3. Abrir un detalle válido y otro con un identificador inexistente.
4. Confirmar que los contactos de ejemplo no abren WhatsApp.
5. Validar el formulario con datos ficticios y comprobar que informa que no se realizó un registro.
6. Simular un fallo de carga del JSON y comprobar los avisos.
7. Revisar las cuatro páginas con una ventana estrecha.

## Limitaciones

Proyecto académico estático. No implementa autenticación, registro persistente, publicación de reseñas, verificación de identidad ni contratación de servicios. Los datos no representan un directorio comercial verificado. Las comprobaciones son manuales; no incluye una suite automatizada.

## Autor

Victor Nuñez
