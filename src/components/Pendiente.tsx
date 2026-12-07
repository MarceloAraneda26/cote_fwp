/** Muestra el valor o, si falta, un recuadro [por completar]. */
export function Dato({ valor, falta = "por completar" }: { valor: string | null; falta?: string }) {
  return valor ? <>{valor}</> : <span className="pendiente">[{falta}]</span>;
}
