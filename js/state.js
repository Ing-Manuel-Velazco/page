/* ============================================================
   js/state.js — Filtro compartido país/estado (mapa ↔ lista ↔ crumbs)
   ============================================================ */
import { norm } from "./core.js";
import { EXPERIENCIAS } from "./data.js?v=linkedin-20261231c";

export const state = { selPais: null, selEstado: null, key: null };
/* La geometría INEGI nombra la entidad "México"; el dato profesional dice "Estado de México" */
export const claveEstado = n => { const k = norm(n); return k === "estado de mexico" ? "mexico" : k; };
const subs = new Set();

export const onFiltro = f => subs.add(f);

export function setFiltro(pais, estado){
  if (estado) {
    /* canonicaliza contra EXPERIENCIAS (evita espacios/variantes del dato geométrico) */
    const canon = EXPERIENCIAS.find(e => claveEstado(e.estado) === claveEstado(estado));
    state.selEstado = canon ? canon.estado : String(estado).trim();
    state.selPais   = canon ? canon.pais : (pais || "México");
  } else if (pais) {
    state.selPais = pais; state.selEstado = null;
  } else {
    state.selPais = null; state.selEstado = null;
  }
  state.key = state.selEstado ? claveEstado(state.selEstado) : null;
  subs.forEach(f => f());
}
