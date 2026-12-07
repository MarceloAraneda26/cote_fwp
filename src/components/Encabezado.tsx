import { datos } from "../data/sitio";
import { Dato } from "./Pendiente";

export function Nav() {
  return (
    <nav className="nav contenedor" aria-label="Principal">
      <ul>
        <li><a href="#sobre">Sobre mí</a></li>
        <li><a href="#productos">Productos</a></li>
        <li><a href="#pasos">Cómo trabajo</a></li>
        <li className="nav-cta"><a href="#contacto">Escríbeme</a></li>
      </ul>
    </nav>
  );
}

export function Portada() {
  return (
    <header className="seccion">
      <p className="t2">Embajadora independiente en <Dato valor={datos.ciudad} falta="ciudad" /></p>
      <h1>
        Hola, soy <Dato valor={datos.nombre} falta="nombre" />{" "}
        <span className="capsula" aria-hidden="true" /> y te muestro la <strong>etiqueta completa</strong>
      </h1>
      <p className="t2">Antes de elegir un suplemento, revisa qué contiene, cuánto cuesta y qué advertencias tiene.</p>
      <div className="botones">
        <a className="boton boton-principal" href="#contacto">Escríbeme</a>
        <a className="boton boton-secundario" href="#productos">Ver productos</a>
      </div>
    </header>
  );
}
