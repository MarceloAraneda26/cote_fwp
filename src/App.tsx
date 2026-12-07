import { Nav, Portada } from "./components/Encabezado";
import { Contacto } from "./components/Contacto";
import { Dato } from "./components/Pendiente";
import { Productos } from "./components/Productos";
import { Seccion } from "./components/Seccion";
import { datos, SITIO_OFICIAL } from "./data/sitio";

export default function App() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Nav />
      <main id="contenido" className="contenedor">
        <Portada />

        <Seccion id="sobre" titulo={<>¿<strong>Quién</strong> soy?</>}>
          <div className="respuesta">
            <p><span className="pendiente">[por completar: foto propia]</span></p>
            <p><Dato valor={datos.relato} falta="por completar: dos o tres líneas en primera persona, sin promesas de salud ni de peso" /></p>
          </div>
        </Seccion>

        <Seccion id="productos" titulo={<>¿Qué <strong>productos</strong> tengo?</>}>
          <Productos />
        </Seccion>

        <Seccion id="antes" titulo={<>¿Qué conviene <strong>saber antes</strong>?</>}>
          <div className="respuesta">
            <ul>
              <li>Son suplementos alimentarios. No son medicamentos ni reemplazan una alimentación variada.</li>
              <li>Consulta antes con tu médico si estás embarazada o amamantando, tienes una enfermedad o tomas medicamentos.</li>
              <li>Si eres sensible a la cafeína, tenlo presente: 24BURN la contiene.</li>
              <li>No superes la porción indicada en el envase.</li>
            </ul>
            <p>Resolución sanitaria: <Dato valor={datos.resolucionSanitaria} /></p>
          </div>
        </Seccion>

        <Seccion id="pasos" titulo={<>¿Cómo <strong>funciona</strong>?</>}>
          <ol className="pasos">
            <li><h3>Me escribes</h3><p>Me cuentas qué quieres saber.</p></li>
            <li><h3>Te muestro todo</h3><p>La etiqueta, el precio y las advertencias.</p></li>
            <li><h3>Coordinamos</h3><p>Entrega: <Dato valor={datos.entrega} /></p><p>Pago: <Dato valor={datos.pago} /></p></li>
          </ol>
        </Seccion>

        <Seccion id="oficial" titulo={<>¿Es el sitio <strong>oficial</strong> de FWP?</>}>
          <div className="respuesta">
            <p><strong>No.</strong> Es mi página personal como embajadora independiente. Future World Products no la administra.</p>
            <p><a href={SITIO_OFICIAL} rel="noopener">Ir al sitio oficial de FWP</a></p>
          </div>
        </Seccion>

        <Seccion id="contacto" titulo={<>¿Cómo me <strong>contactas</strong>?</>}>
          <Contacto />
        </Seccion>
      </main>

      <footer className="pie contenedor">
        <p>Con Coté. Sitio personal de <Dato valor={datos.nombre} falta="nombre" />, embajadora independiente. FWP, RENÖVA+ y 24BURN son nombres de sus respectivos titulares.</p>
        <p>Publicidad. Suplementos alimentarios, no son medicamentos.</p>
        <p>Datos de boleta: <Dato valor={datos.datosBoleta} /></p>
      </footer>
    </>
  );
}
