/* Ápolis (demo FARLO) — agendamento pelo WhatsApp. Sem dependências. */
(function () {
  "use strict";
  var WA_LINK = "https://wa.me/message/VBEYJDKZ53LWM1"; // link da bio do Instagram da Ápolis (não aceita texto pronto)

  // Entrada suave das seções (sem JS, tudo aparece normalmente)
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rev").forEach(function (el) { io.observe(el); });
  }

  var form = document.getElementById("form-agenda");
  if (!form) return;
  var nome = form.elements.nome;
  var trat = form.elements.tratamento;
  var dia = form.elements.dia;
  var turno = form.elements.turno;

  // Nome: só letras, espaço, apóstrofo e hífen; sem espaços repetidos; até 60
  nome.addEventListener("input", function () {
    var limpo = nome.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, "").replace(/\s{2,}/g, " ").replace(/^\s+/, "").slice(0, 60);
    if (limpo !== nome.value) nome.value = limpo;
    marcar(nome, true);
  });
  [trat, dia, turno].forEach(function (el) {
    el.addEventListener("change", function () { marcar(el, true); });
  });

  // Botões "Agendar" dos cards escolhem o tratamento
  document.querySelectorAll("[data-trat]").forEach(function (a) {
    a.addEventListener("click", function () {
      trat.value = a.getAttribute("data-trat");
      marcar(trat, true);
      setTimeout(function () { nome.focus({ preventScroll: true }); }, 400);
    });
  });

  function valido(el) {
    if (el === nome) return el.value.trim().replace(/[' -]/g, "").length >= 2;
    return el.value !== "";
  }
  function marcar(el, soLimpar) {
    var ok = valido(el);
    var msg = document.getElementById("e-" + el.id.slice(2));
    if (ok) { el.removeAttribute("aria-invalid"); msg.hidden = true; }
    else if (!soLimpar) { el.setAttribute("aria-invalid", "true"); msg.hidden = false; }
    return ok;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var campos = [nome, trat, dia, turno];
    var primeiro = null;
    campos.forEach(function (el) { if (!marcar(el, false) && !primeiro) primeiro = el; });
    if (primeiro) { primeiro.focus(); return; }
    // Com o número da clínica, trocar por wa.me/<número>?text=... com tratamento, dia e turno
    window.open(WA_LINK, "_blank", "noopener");
  });
})();
