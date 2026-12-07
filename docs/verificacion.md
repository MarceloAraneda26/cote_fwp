# Verificación y entrega (Fase 5)

Medido en local sobre la versión compilada. Al publicar, los puntajes pueden cambiar según el hospedaje y las fotos que se agreguen.

## Resultados

| Prueba | Resultado |
|---|---|
| Compilación (`npm run build`) | Correcta |
| Anchos 375, 768 y 1440 px | Sin desborde horizontal. Capturas en `docs/capturas/` |
| Contraste (47 pares) | Todos cumplen. Ver `docs/contraste.md` |
| Teclado | 14 elementos en orden lógico, todos con foco visible. El primero es "Saltar al contenido" |
| Desplegables y formulario con Enter | Funcionan |
| Animaciones reducidas | Sin transiciones ni desplazamiento suave, contenido visible de inmediato |
| Estructura | Idioma `es`, un `h1`, jerarquía correcta, campos con etiqueta, enlaces internos válidos |
| Errores de consola | Ninguno |
| Guion largo y voseo | No se encontraron |

## Lighthouse 13.7.0

| Categoría | Celular | Computador |
|---|---|---|
| Rendimiento | 100 | 100 |
| Accesibilidad | 100 | 100 |
| Buenas prácticas | 100 | 100 |
| Primer contenido visible | 1,4 s | 0,4 s |
| Contenido principal visible | 1,4 s | 0,4 s |
| Tiempo de bloqueo | 0 ms | 0 ms |
| Desplazamiento de diseño | 0,005 | 0,003 |

No se midió posicionamiento en buscadores, porque la página lleva `noindex` mientras sea borrador.

## No verificado

- Prueba en un celular físico y en Safari o Firefox.
- Lectura con lector de pantalla.
- Envío real a WhatsApp (falta el número).

## Pendientes de contenido por sección

| Sección | Pendiente |
|---|---|
| Portada | Nombre, ciudad y foto en la cápsula |
| ¿Quién soy? | Foto propia y relato |
| Productos | Fotos propias, precios, lista completa de ingredientes y advertencias |
| 24BURN | Porción, número de porciones y sabor |
| ¿Qué conviene saber antes? | Resolución sanitaria y validar las advertencias |
| ¿Cómo funciona? | Formas de entrega y de pago |
| Contacto | WhatsApp, Instagram y correo |
| Pie | Nombre y datos de boleta |

## Decisiones que se apartaron del prompt

| Decisión | Razón |
|---|---|
| Sin bloque de cifras del negocio | No hay cifras reales. Solo se muestran datos del envase |
| Sin testimonio en la página (queda en `/sistema`) | No hay testimonios reales |
| El formulario abre WhatsApp en vez de enviar datos | No recopila datos personales ni requiere servidor |
| Colores propios, sin la marca TIBOX | Es un sitio personal |
| Urbanist desde Google Fonts | Pendiente guardar la fuente en el sitio antes de publicar |
| Sin logos de FWP ni imágenes de terceros | Falta autorización escrita |

## Cómo correrlo y compilarlo

Ver `README.md`.
