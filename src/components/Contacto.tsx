import { useState, type FormEvent } from "react";
import { datos, productos } from "../data/sitio";

/** Arma el mensaje y abre WhatsApp. No guarda ni envía datos a ningún servidor. */
export function Contacto() {
  const [estado, setEstado] = useState("");

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!datos.whatsapp) {
      setEstado("Falta configurar el número de WhatsApp.");
      return;
    }
    const campos = new FormData(evento.currentTarget);
    const nombre = String(campos.get("nombre") ?? "").trim();
    const mensaje = [
      "Hola, vi tu página.",
      nombre ? `Soy ${nombre}.` : "",
      `Quiero información sobre ${campos.get("producto")}.`,
      String(campos.get("consulta") ?? "").trim(),
    ].filter(Boolean).join(" ");
    setEstado("");
    window.open(`https://wa.me/${datos.whatsapp}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
  }

  return (
    <>
      <form className="formulario" onSubmit={enviar}>
        <label>Tu nombre (opcional)
          <input name="nombre" autoComplete="given-name" />
        </label>
        <label>Producto
          <select name="producto">
            {productos.map((p) => <option key={p.nombre}>{p.nombre}</option>)}
            <option>los dos productos</option>
          </select>
        </label>
        <label>Tu consulta
          <textarea name="consulta" rows={3} />
        </label>
        <p className="estado" role="status">{estado}</p>
        <div><button className="boton boton-principal" type="submit">Abrir WhatsApp</button></div>
        <p className="t3">El mensaje se abre en tu WhatsApp. Esta página no guarda lo que escribes. No incluyas datos de salud.</p>
      </form>
      {datos.instagram && (
        <p>Instagram: <a href={`https://www.instagram.com/${datos.instagram}/`} rel="noopener">@{datos.instagram}</a></p>
      )}
      {datos.correo && <p>Correo: <a href={`mailto:${datos.correo}`}>{datos.correo}</a></p>}
    </>
  );
}
