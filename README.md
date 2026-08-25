# Muestrario de sitios web

Un muestrario de nueve sitios de muestra, cada uno construido a medida (sin plantillas ni frameworks) y agrupado en tres niveles de complejidad: **Básico**, **Medio** y **Premium**.

Abrí `index.html` en el navegador para ver el catálogo completo.

## Proyectos

| Nº | Sitio | Rubro | Nivel |
|---|---|---|---|
| 01 | Regatta & Co. | Alta costura | Medio |
| 02 | Kiln Supply Co. | E-commerce | Medio |
| 03 | Marlowe & Vance | Corporativo | Básico |
| 04 | Ferro Bistró | Hostelería | Medio |
| 05 | Cuaderno Sur | Editorial | Medio |
| 06 | Almacén Nº4 | E-commerce | Medio |
| 07 | Thornbury House | Alta costura | Premium |
| 08 | Meridian Watch | Tecnología | Premium |
| 09 | Bravo Electricidad | Servicios | Básico |

## Stack

HTML y CSS a medida por proyecto (algunos con JS liviano, sin dependencias). Los sitios de nivel Premium usan animaciones nativas ligadas al scroll (`animation-timeline`), con degradación progresiva para navegadores sin soporte.

## Estructura

```
index.html              punto de entrada, catálogo de proyectos
assets/                  estilos y JS del catálogo, imágenes compartidas
projects/                sitios de nivel Básico y Medio
thornbury-house/         sitio Premium (moda)
meridian/                sitio Premium (tecnología)
bravo-electricidad/      sitio Básico (servicios)
```

Cada carpeta de proyecto Premium incluye un `CREDITS.md` con la fuente y licencia de sus imágenes (todas de uso libre). El resto de las imágenes compartidas están listadas en `assets/images/manifest.json`.

## Notas

Sitio de muestra con fines de portfolio. Las marcas, productos y datos de contacto son ficticios.
