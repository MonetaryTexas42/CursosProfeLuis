/* ECOEMS · Registro de práctica para herramientas embebidas.
   Escucha eventos `ecoems:practice` y los guarda con app_log_practice.
   Carga después de tool-gate.js (requiere ECOEMS_SUPABASE). */
(function () {
  "use strict";

  function send(entry) {
    try {
      var supabase = window.ECOEMS_SUPABASE;
      if (!supabase || !entry) return;
      supabase
        .rpc("app_log_practice", {
          p_tool: entry.tool,
          p_activity: entry.activity || "actividad",
          p_detail: entry.detail || {},
          p_is_correct: entry.ok === undefined || entry.ok === null ? null : Boolean(entry.ok)
        })
        .catch(function () { /* no interrumpir la práctica */ });
    } catch (e) { /* ignorar */ }
  }

  window.ECOEMS_PRACTICE_TRACK = send;

  document.addEventListener("ecoems:practice", function (event) {
    if (event && event.detail) send(event.detail);
  });
})();
