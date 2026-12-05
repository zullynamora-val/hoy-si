/* Hoy Sí · enlaces y rastreo de las páginas.
   Los enlaces de pago salen de Hotmart (ver lanzamiento/estado.md). Cambiar SOLO aquí. */
var HOYSI = {
  // Principal: con checkoutMode=10 el checkout muestra los order bumps (regla de la skill).
  principal: "https://pay.hotmart.com/A108806110A?checkoutMode=10",
  // Upsells y downsells: si el widget de Hotmart no carga, el botón usa estos enlaces.
  reto28: "",
  reto14: "",
  min30: "",
  min15: ""
};

(function () {
  var qs = window.location.search.replace(/^\?/, "");
  var params = new URLSearchParams(qs);

  // Pasa los parámetros de la visita (utm, fbclid…) a los enlaces de Hotmart y a las páginas propias.
  function conParams(url) {
    if (!url || !qs) return url;
    var u = new URL(url, window.location.href);
    params.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.set(k, v); });
    if (u.hostname.indexOf("hotmart.com") > -1) {
      var camp = params.get("utm_campaign");
      var src = params.get("utm_source");
      if (src && !u.searchParams.has("src")) u.searchParams.set("src", src);
      if (camp && !u.searchParams.has("sck")) u.searchParams.set("sck", camp);
    }
    return u.toString();
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Botones de compra: data-pago="principal" | "reto28" | …
    document.querySelectorAll("[data-pago]").forEach(function (a) {
      var url = HOYSI[a.getAttribute("data-pago")];
      if (url) a.href = conParams(url);
      else a.classList.add("oculto", "sin-enlace");
    });
    // Enlaces internos (No, gracias / siguiente página) conservan los parámetros.
    document.querySelectorAll("a[data-interno]").forEach(function (a) {
      a.href = conParams(a.getAttribute("href"));
    });
    // Widget de compra a un clic de Hotmart: si a los 4 s no cargó, se muestra el respaldo.
    var w = document.getElementById("hotmart-sales-funnel");
    if (w) {
      setTimeout(function () {
        if (!w.children.length) {
          document.querySelectorAll(".respaldo:not(.sin-enlace)").forEach(function (el) { el.classList.remove("oculto"); });
        }
      }, 4000);
    }
  });
})();
