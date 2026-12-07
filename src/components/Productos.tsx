import { productos, type Producto } from "../data/sitio";

const ETIQUETA = "ver etiqueta";

function Tarjeta({ p }: { p: Producto }) {
  return (
    <article className={`producto producto-${p.tema}`}>
      {p.foto && (
        <div className="producto-foto"><img src={p.foto} alt={`Envase de ${p.nombre}`} loading="lazy" /></div>
      )}
      <h3>{p.nombre}</h3>
      <p>{p.descripcion}{p.contieneCafeina && <> <strong>Contiene cafeína.</strong></>}</p>
      <ul className="cifras">
        <li><b>{p.contenido}</b><span>contenido</span></li>
        <li><b>{p.porcion ?? ETIQUETA}</b><span>porción</span></li>
        <li><b>{p.porciones ?? ETIQUETA}</b><span>porciones</span></li>
      </ul>
      <p className="t3">{p.nota}</p>
      <details>
        <summary>Ingredientes declarados</summary>
        <p>{p.ingredientes}</p>
        <p>Antes de consumirlo, revisa la lista completa y las advertencias en la etiqueta del envase.</p>
      </details>
      {p.precio && <p>Precio de referencia: <strong>{p.precio}</strong>. Te lo confirmo al escribirme, junto con el costo de envío.</p>}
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
