import { useEffect, useRef, useState, type ReactNode } from "react";

/** Sección con título en forma de pregunta y aparición suave al hacer scroll. */
export function Seccion({ id, titulo, children }: { id: string; titulo: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisible(true);
        observador.disconnect();
      }
    }, { threshold: 0.1 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`seccion aparece${visible ? " visible" : ""}`} aria-labelledby={`t-${id}`}>
      <h2 id={`t-${id}`}>{titulo}</h2>
      {children}
    </section>
  );
}
