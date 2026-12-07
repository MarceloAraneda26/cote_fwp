import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/componentes.css";

document.documentElement.classList.add("js");

// /sistema solo se incluye en desarrollo
const Sistema = import.meta.env.DEV && window.location.pathname === "/sistema"
  ? lazy(() => import("./sistema/Sistema"))
  : null;

createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    {Sistema ? <Suspense fallback={null}><Sistema /></Suspense> : <App />}
  </StrictMode>,
);
