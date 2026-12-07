# cote_fwp

Página personal "Con Coté" de una embajadora independiente. No es el sitio oficial de Future World Products y no cobra en línea.

Estado: **borrador**. No publicar hasta completar los pendientes.

## Tecnología

React, Vite y TypeScript, con CSS propio.

## Cómo correrlo en local

```bash
npm install
npm run dev
```

La página de revisión de colores y componentes está en `/sistema` (solo en desarrollo).

## Cómo compilarlo

```bash
npm run build
```

El resultado queda en `dist/`.

## Cómo completar el contenido

Editar `src/data/sitio.ts`. Todo lo que está en `null` se muestra como `[por completar]`.

## Estructura

```
src/
  App.tsx            página principal
  main.tsx           punto de entrada
  components/        encabezado, productos, contacto, sección, datos pendientes
  data/sitio.ts      contenido editable
  styles/            tokens de diseño y componentes
  sistema/           revisión visual (solo desarrollo)
docs/                brief de diseño y tabla de contraste
```

## Reglas de contenido

- Sin promesas de salud, peso o rejuvenecimiento, y sin "antes y después".
- Sin logos ni fotos de terceros sin autorización escrita.
- Sin testimonios inventados.
- Español neutro.

## Pendientes antes de publicar

- [ ] Autorización de FWP para tener página propia y nombrar los productos
- [ ] Número de resolución sanitaria en Chile
- [ ] Datos de la embajadora, fotos, precios y contacto
- [ ] Porción, porciones y sabor de 24BURN según etiqueta
- [ ] Validar las advertencias con la etiqueta
- [ ] Revisar el nombre en INAPI, NIC Chile e Instagram
- [ ] Guardar la fuente Urbanist dentro del sitio en vez de cargarla desde Google Fonts
- [ ] Quitar `noindex` en `index.html`
