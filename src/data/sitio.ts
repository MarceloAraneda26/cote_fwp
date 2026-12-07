// Contenido del sitio. Lo que esté en null no se muestra o aparece como [por completar].
// Para completar la página basta con editar este archivo.

export interface Datos {
  /** Nombre corto que se usa en el saludo */
  nombre: string | null;
  nombreCompleto: string | null;
  ciudad: string | null;
  relato: string | null;
  /** Número de WhatsApp en formato internacional, solo dígitos (569XXXXXXXX) */
  whatsapp: string | null;
  /** Usuario de Instagram sin @. Activar solo cuando la cuenta exista (cote.fwp). */
  instagram: string | null;
  /** Activar solo cuando el correo exista (cote.fwp.ventas@gmail.com). */
  correo: string | null;
  entrega: string | null;
  pago: string | null;
  /** Si es null, la línea no se muestra */
  resolucionSanitaria: string | null;
  /** Si es null, la línea no se muestra. Por confirmar si la boleta la emite FWP. */
  datosBoleta: string | null;
}

export const datos: Datos = {
  nombre: "Coté",
  nombreCompleto: "María José Sepúlveda",
  ciudad: "Curicó",
  relato:
    "Soy María José, aunque casi todos me dicen Coté. Vivo en Curicó y me gusta saber qué estoy tomando antes de recomendarlo. Por eso te muestro la etiqueta, el precio y las advertencias, y respondo tus dudas sin apuro.",
  whatsapp: "56932489946",
  instagram: null,
  correo: null,
  entrega: "Despacho en Curicó y alrededores, y envíos a todo Chile.",
  pago: "Transferencia o efectivo.",
  resolucionSanitaria: null,
  datosBoleta: null,
};

export interface Producto {
  nombre: string;
  tema: "rosa" | "verde";
  descripcion: string;
  contieneCafeina: boolean;
  contenido: string;
  porcion: string | null;
  porciones: string | null;
  nota: string;
  ingredientes: string;
  /** Precio de referencia; se confirma por WhatsApp */
  precio: string | null;
  /** Ruta de una foto propia del envase, o null para no mostrar foto */
  foto: string | null;
}

export const productos: Producto[] = [
  {
    nombre: "RENÖVA+",
    tema: "rosa",
    descripcion: "Mezcla en polvo para bebida, a base de colágeno hidrolizado y fibra de avena, sabor berries.",
    contieneCafeina: false,
    contenido: "315 g",
    porcion: "15 g",
    porciones: "21",
    nota: "Se prepara con 250 ml de agua.",
    ingredientes: "Colágeno hidrolizado, biopéptidos activos, resveratrol, coenzima Q10, fibra de avena, vitaminas y minerales.",
    precio: "$49.990",
    foto: null,
  },
  {
    nombre: "24BURN",
    tema: "verde",
    descripcion: "Suplemento alimentario en polvo con extracto de té verde, Panax ginseng y L-carnitina.",
    contieneCafeina: true,
    contenido: "500 g",
    porcion: null,
    porciones: null,
    nota: "Se prepara con 200 ml de agua.",
    ingredientes: "Té verde, L-carnitina, Panax ginseng, guaraná, cafeína, kelp, fibra, prebióticos y vitaminas.",
    precio: "$35.990",
    foto: null,
  },
];

export const SITIO_OFICIAL = "https://futureworldproducts.com/es";
