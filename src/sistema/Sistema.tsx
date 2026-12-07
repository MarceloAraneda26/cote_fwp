// Página interna de revisión de colores y componentes. Solo existe en desarrollo (/sistema).
import { Productos } from "../components/Productos";

const COLORES = ["marca", "accion-hover", "rosa", "rosa-suave", "verde", "verde-suave", "lila", "celeste", "mantequilla", "durazno", "menta"];
const OSCUROS = ["marca", "accion-hover", "rosa", "verde"];

export default function Sistema() {
  return (
    <main className="contenedor">
      <section className="seccion">
        <h1>Sistema <strong>visual</strong></h1>
        <p className="t3">Página interna de desarrollo. No se publica.</p>
        <div className="tarjetas">
          {COLORES.map((c) => (
            <div key={c} className="respuesta" style={{ background: `var(--c-${c})`, color: OSCUROS.includes(c) ? "#fff" : undefined }}>--c-{c}</div>
          ))}
        </div>
      </section>
      <section className="seccion">
        <h2>Botones</h2>
        <div className="botones">
          <button className="boton boton-principal" type="button">Principal</button>
          <button className="boton boton-secundario" type="button">Secundario</button>
        </div>
      </section>
      <section className="seccion">
        <h2>Tarjetas de producto</h2>
        <Productos />
      </section>
      <section className="seccion">
        <h2>Testimonio</h2>
        <figure className="testimonio">
          <blockquote><p><span className="pendiente">[por completar: testimonio real, con permiso y sin promesas de salud]</span></p></blockquote>
          <figcaption><span className="pendiente">[nombre y fecha]</span></figcaption>
        </figure>
      </section>
    </main>
  );
}
