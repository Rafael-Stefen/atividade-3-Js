(function () {
  const filtros = document.querySelector('.filtros');
  const chips = document.querySelectorAll('.filtros .chip');
  const cards = document.querySelectorAll('.cards .card');
  const contagemEl = document.getElementById('contagem'); 

  if (!filtros || chips.length === 0 || cards.length === 0) return;

  function aplicarFiltro(valor) {
    let visiveis = 0;

    cards.forEach((card) => {
      const status = (card.getAttribute('data-status') || '').trim().toLowerCase();
      const mostra = valor === 'todos' || status === valor;

      card.classList.toggle('is-hidden', !mostra);
      if (mostra) visiveis++;
    });

    if (contagemEl) {
      contagemEl.textContent = `${visiveis} projeto${visiveis === 1 ? '' : 's'} exibido${visiveis === 1 ? '' : 's'}`;
    }
  }
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => {
        c.classList.remove('is-active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed', 'true');

      aplicarFiltro((chip.dataset.filter || '').toLowerCase());
    });
  });
  const ativo = document.querySelector('.filtros .chip.is-active');
  const filtroInicial = ativo ? (ativo.dataset.filter || 'todos').toLowerCase() : 'todos';
  aplicarFiltro(filtroInicial);
})();
