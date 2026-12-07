// Contenido del sitio. Todo lo que esté en null se muestra como [por completar].
// Para completar la página basta con editar este archivo.

export interface Datos {
  nombre: string | null;
  ciudad: string | null;
  relato: string | null;
  /** Número de WhatsApp en formato internacional, solo dígitos (569XXXXXXXX) */
  whatsapp: string | null;
  instagram: string | null;
  correo: string | null;
  entrega: string | null;
  pago: string | null;
  resolucionSanitaria: string | null;
  datosBoleta: string | null;
}

export const datos: Datos = {
  nombre: null,
  ciudad: null,
  relato: null,
  whatsapp: null,
  instagram: null,
  correo: null,
  entrega: null,
  pago: null,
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
  precio: string | null;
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
    nota: "Datos del envase, por confirmar con la etiqueta vigente en Chile. Preparación: 250 ml de agua.",
    ingredientes: "Colágeno hidrolizado, biopéptidos activos, resveratrol, coenzima Q10, fibra de avena, vitaminas y minerales.",
    precio: null,
  },
  {
    nombre: "24BURN",
    tema: "verde",
    descripcion: "Suplemento alimentario en polvo con extracto de té verde, Panax ginseng y L-carnitina.",
    contieneCafeina: true,
    contenido: "500 g",
    porcion: null,
    porciones: null,
    nota: "Porción, porciones y sabor por confirmar con la etiqueta. Preparación: 200 ml de agua.",
    ingredientes: "Té verde, L-carnitina, Panax ginseng, guaraná, cafeína, kelp, fibra, prebióticos y vitaminas.",
    precio: null,
  },
];

export const SITIO_OFICIAL = "https://futureworldproducts.com/es";
