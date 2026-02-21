/**
 * Sistema Funcionários - Retirada de peças por marca
 */

(function () {
  const gridMarcas = document.getElementById('gridMarcas');
  const areaPecas = document.getElementById('areaPecas');
  let marcaSelecionada = null;

  function renderBotoesMarcas() {
    gridMarcas.innerHTML = '';
    MARCAS.forEach(marca => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-marca';
      btn.textContent = getNomeMarca(marca);
      btn.dataset.marca = marca;
      btn.addEventListener('click', () => selecionarMarca(marca));
      gridMarcas.appendChild(btn);
    });
  }

  function selecionarMarca(marca) {
    marcaSelecionada = marca;
    document.querySelectorAll('.btn-marca').forEach(b => b.classList.remove('ativo'));
    const btn = document.querySelector(`.btn-marca[data-marca="${marca}"]`);
    if (btn) btn.classList.add('ativo');
    renderPecasMarca(marca);
  }

  function renderPecasMarca(marca) {
    areaPecas.classList.remove('vazio');
    areaPecas.innerHTML = '';

    const titulo = document.createElement('h2');
    titulo.style.marginBottom = '1rem';
    titulo.style.fontSize = '1.2rem';
    titulo.textContent = `Peças disponíveis – ${getNomeMarca(marca)}`;
    areaPecas.appendChild(titulo);

    const lista = document.createElement('div');
    lista.className = 'lista-pecas';

    const estoque = getEstoque();
    const pecasMarca = estoque[marca] || {};

    TIPOS_PECAS.forEach(tipo => {
      const qtd = pecasMarca[tipo.id] ?? 0;
      const item = document.createElement('div');
      item.className = 'item-peca';
      item.innerHTML = `
        <span class="nome">${tipo.nome}</span>
        <span class="qtd ${qtd === 0 ? 'zerado' : qtd <= 3 ? 'baixo' : ''}">Restante: ${qtd}</span>
        <div class="grupo-acoes">
          <input type="number" class="input-qtd" value="1" min="1" max="${qtd}" data-tipo="${tipo.id}" data-max="${qtd}">
          <button type="button" class="btn-retirar" data-tipo="${tipo.id}" ${qtd === 0 ? 'disabled' : ''}>Retirar</button>
        </div>
      `;
      lista.appendChild(item);
    });

    areaPecas.appendChild(lista);

    lista.querySelectorAll('.btn-retirar').forEach(btn => {
      btn.addEventListener('click', () => {
        const tipoId = btn.dataset.tipo;
        const input = lista.querySelector(`.input-qtd[data-tipo="${tipoId}"]`);
        const qtd = Math.max(1, parseInt(input.value, 10) || 1);
        const resultado = retirarPeca(marca, tipoId, qtd);
        if (resultado.retirada > 0) {
          renderPecasMarca(marca);
        }
      });
    });

    lista.querySelectorAll('.input-qtd').forEach(input => {
      input.addEventListener('change', function () {
        const max = parseInt(this.dataset.max, 10);
        let val = parseInt(this.value, 10) || 1;
        this.value = Math.min(Math.max(1, val), max);
      });
    });
  }

  renderBotoesMarcas();
})();
