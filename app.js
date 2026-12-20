/* ============================================================
   KITADI BUSINESS — app.js
   ============================================================
   Fluxo único: o visitante clica em «Quero vender o meu ouro»
   (ou num artigo), escolhe o tipo de artigo e vai logo para o
   WhatsApp com a mensagem pronta.

   Os links wa.me estão directamente no index.html (cada artigo
   é um <a href="https://wa.me/...">) — assim funcionam mesmo
   sem JavaScript e não são bloqueados como popups.

   Número oficial confirmado: 923 690 461 → 244923690461.
   ============================================================ */

const el = {
  year: document.getElementById("year"),
};

if (el.year) {
  el.year.textContent = new Date().getFullYear();
}
