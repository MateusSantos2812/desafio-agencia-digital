// Enquete anônima: contagem local, sem envio de dados pessoais.
  const botoes = document.querySelectorAll("#enquete button[data-cor]");
  const resultado = document.getElementById("resultado-enquete");
  function lerVotos() {
    try { return JSON.parse(localStorage.getItem("vivaCircularVotos") || "{}"); }
    catch { return {}; }
  }
  function mostrarResultado() {
    const votos = lerVotos();
    const total = Object.values(votos).reduce((a, b) => a + b, 0);
    if (!total) { resultado.innerHTML = ""; return; }
    resultado.innerHTML = Object.entries(votos).map(([cor, n]) => {
      const pct = Math.round((n / total) * 100);
      return `<p><strong>${cor}:</strong> ${n} voto(s) — ${pct}%</p><div class="bar"><i style="width:${pct}%"></i></div>`;
    }).join("") + `<p><small>Total: ${total} voto(s) neste navegador.</small></p>`;
  }
  botoes.forEach((b) => b.addEventListener("click", () => {
    const votos = lerVotos();
    votos[b.dataset.cor] = (votos[b.dataset.cor] || 0) + 1;
    localStorage.setItem("vivaCircularVotos", JSON.stringify(votos));
    mostrarResultado();
  }));
  mostrarResultado();
