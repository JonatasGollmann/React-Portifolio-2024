// Se algo falhar, a página não fica presa atrás do pre-loader. Fica em arquivo próprio porque a política de segurança (vercel.json) não aceita script dentro do HTML.
(function () {
  var carga = document.getElementById("carga");
  if (!carga) return;
  carga.dataset.limite = String(setTimeout(function () { carga.remove(); document.documentElement.classList.remove("carregando"); }, 9000));
})();
