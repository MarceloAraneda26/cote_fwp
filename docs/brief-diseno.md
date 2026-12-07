# Brief de diseño: Con Coté

Fase 1. Estado: pendiente de aprobación.
Referencia de estilo: análisis de diseño de RonDesignLab (documento local, secciones 3.1, 4 y 5).

## 1. Objetivo

Presentar a una embajadora independiente de productos FWP y lograr que quien visita le escriba por WhatsApp.

No es una tienda, no reemplaza al sitio oficial de FWP y no cobra en línea.

- **Nombre del sitio:** Con Coté (provisional, falta revisar INAPI, NIC Chile e Instagram)
- **Nombre de la embajadora:** [por completar]
- **Ciudad:** [por completar]
- **Tono:** cercano, trato de tú
- **Idioma:** español
- **Tecnología:** React, Vite y TypeScript, con CSS propio
- **Publicación:** solo local hasta que haya aprobación explícita

## 2. Público

Hipótesis de trabajo, por confirmar: personas adultas que llegan desde Instagram o WhatsApp de la embajadora, ven la página en el celular y quieren saber quién es antes de escribirle.

- **Edad, ciudad e intereses:** [por completar]
- **Qué les preocupa:** si es una persona real, qué contiene cada producto, cuánto cuesta y si la página es oficial.
- **Qué necesitan para confiar:** foto propia, etiqueta completa, precio claro, advertencias visibles y decir sin rodeos que es un sitio independiente.

Por esto el diseño parte desde el celular (375 px).

## 3. Recorrido del visitante

| Orden | Duda que resuelve | Sección | Lleva a |
|---|---|---|---|
| 1 | ¿Qué es esto y con quién hablo? | Portada | Conocerla o escribir |
| 2 | ¿Quién es? | Sobre ella | Confiar y mirar productos |
| 3 | ¿Qué ofrece? | Productos | Revisar la información |
| 4 | ¿Qué debo saber antes de comprar? | Antes de elegir | Decidir con información |
| 5 | ¿Cómo se pide? | Cómo trabajo | Escribir |
| 6 | ¿Es el sitio oficial? | Transparencia | Ir a FWP o seguir aquí |
| 7 | ¿Cómo la contacto? | Contacto | WhatsApp |

## 4. Mapa del sitio

- `/` (única página pública)
- `/sistema` (solo en desarrollo, para revisar colores y componentes)

## 5. Estructura de la página principal

1. **Navegación en píldoras:** Sobre mí, Productos, Cómo trabajo, y botón "Escríbeme".
2. **Portada:** título grande con una cápsula dentro de la frase, por ejemplo "Hola, soy [nombre] (cápsula con su foto) y te **muestro la etiqueta completa**". Botón principal a WhatsApp y secundario a productos.
3. **¿Quién soy?:** foto propia y relato de dos o tres líneas en primera persona. [por completar]
4. **¿Qué productos tengo?:** una tarjeta pastel por producto, con nombre, formato, precio, ingredientes y advertencias.
   - RENÖVA+: colágeno hidrolizado en polvo, sabor berries, 315 g. Precio [por completar].
   - 24BURN: bebida en polvo sabor té limón, 500 g, contiene cafeína. Precio [por completar].
5. **¿Qué conviene saber antes?:** son suplementos alimentarios y no medicamentos, consultar al médico ante embarazo, enfermedades o medicamentos, resolución sanitaria [por completar].
6. **¿Cómo funciona?:** tres pasos (me escribes, te muestro etiqueta y precio, coordinamos la entrega). Formas de entrega y pago [por completar].
7. **¿Es el sitio oficial de FWP?:** respuesta directa ("No") y enlace a futureworldproducts.com.
8. **Contacto:** formulario corto que abre WhatsApp con el mensaje ya escrito. No guarda ni envía datos a ningún servidor. Número [por completar].
9. **Pie:** aviso de embajadora independiente, titularidad de las marcas, datos de boleta [por completar].

## 6. Qué se toma de RonDesignLab y cómo se aplica

| Recurso | Aplicación aquí |
|---|---|
| Fondo casi blanco y texto casi negro | Base de toda la página |
| Títulos grandes con palabras en negrita | Portada y títulos de sección |
| Cápsula dentro de la frase | Foto propia de la embajadora en la portada. Sin foto, un bloque de color |
| Tarjetas de esquinas amplias y pasteles | Una por producto y una por paso |
| Botones píldora | Principal: WhatsApp. Secundario con borde fino: ver productos |
| Preguntas reales como títulos | Todas las secciones |
| Narrativa por scroll | El orden de la sección 3 |
| Animaciones suaves | Solo aparición al hacer scroll, desactivada con `prefers-reduced-motion` |

## 7. Qué no se toma

- Vidrio esmerilado sobre fotos y manchas de color intensas.
- Emojis en botones y títulos.
- Widget flotante de video.
- Texto delgado y enorme sobre imágenes.
- Cifras sin fuente.

## 8. Reglas propias de este sitio

- No prometer salud, bajar de peso, rejuvenecer ni "quemar grasa". No usar antes y después.
- No usar el titular del envase "Dosis diaria de juventud".
- Sin logos de FWP ni fotos de terceros mientras no exista autorización escrita.
- Sin testimonios hasta tener reales y con permiso.
- Sin la marca de TIBOX: es un sitio personal.

## 9. Decisiones que se apartan del prompt

| Decisión | Razón |
|---|---|
| El bloque de cifras se construye en `/sistema` pero no aparece en la página | No hay cifras reales del negocio |
| El testimonio queda solo en `/sistema` | No hay testimonios reales |
| El formulario abre WhatsApp en vez de enviar datos | Evita recopilar datos personales y no requiere servidor |

## 10. Pendientes de contenido y permisos

- [ ] Nombre, ciudad y relato de la embajadora
- [ ] Foto propia de ella y de los envases
- [ ] Precios, ingredientes y advertencias según etiqueta
- [ ] Número de WhatsApp, Instagram y correo
- [ ] Número de resolución sanitaria en Chile
- [ ] Autorización de FWP para tener página propia y nombrar productos
- [ ] Revisión del nombre en INAPI, NIC Chile e Instagram
- [ ] Colores o logo propios (si no hay, se proponen en la Fase 2)
- [ ] Dónde se publicará
