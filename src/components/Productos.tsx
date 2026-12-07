import { productos, type Producto } from "../data/sitio";
import { Dato } from "./Pendiente";

function Tarjeta({ p }: { p: Producto }) {
  return (
    <article className={`producto producto-${p.tema}`}>
      <div className="producto-foto"><span className="pendiente">[por completar: foto propia del envase]</span></div>
      <h3>{p.nombre}</h3>
      <p>{p.descripcion}{p.contieneCafeina && <> <strong>Contiene cafeína.</strong></>}</p>
      <ul className="cifras">
        <li><b>{p.contenido}</b><span>contenido</span></li>
        <li><b><Dato valor={p.porcion} falta="?" /></b><span>porción</span></li>
        <li><b><Dato valor={p.porciones} falta="?" /></b><span>porciones</span></li>
      </ul>
      <p className="t3">{p.nota}</p>
      <details>
        <summary>Ingredientes declarados</summary>
        <p>{p.ingredientes}</p>
        <p><span className="pendiente">[por completar: lista completa y advertencias según etiqueta]</span></p>
      </details>
      <p>Precio: <Dato valor={p.precio} /></p>
    </article>
  );
}

export function Productos() {
  return (
    <div className="tarjetas">
      {productos.map((p) => <Tarjeta key={p.nombre} p={p} />)}
    </div>
  );
}
