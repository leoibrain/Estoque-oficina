/**
 * Sistema Admin - Reposição e atualização de estoque
 */

(function () {
  const form = document.getElementById('formReposicao');
  const selMarca = document.getElementById('selMarca');
  const selPeca = document.getElementById('selPeca');
  const novaQtd = document.getElementById('novaQtd');
  const msgFlash = document.getElementById('msgFlash');
  const gridMarcasAdmin = document.getElementById('gridMarcasAdmin');
  const listaPecasAdmin = document.getElementById('listaPecasAdmin');
  let marcaAdminSelecionada = null;

  function mostrarMsg(texto, tipo) {
    msgFlash.innerHTML = `<div class="msg-flash ${tipo}">${texto}</div>`;
    setTimeout(() => { msgFlash.innerHTML = ''; }, 4000);
  }

  function preencherSelectMarca() {
    selMarca.innerHTML = '<option value="">Selecione a marca</option>';
    MARCAS.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = getNomeMarca(m);
      selMarca.appendChild(opt);
    });
  }

  function preencherSelectPeca() {
    selPeca.innerHTML = '<option value="">Selecione a peça</option>';
    TIPOS_PECAS.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.nome;
      selPeca.appendChild(opt);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const marca = selMarca.value;
    const tipoId = selPeca.value;
    const qtd = parseInt(novaQtd.value, 10);
    if (!marca || !tipoId || isNaN(qtd) || qtd < 0) {
      mostrarMsg('Preencha marca, peça e quantidade válida.', 'erro');
      return;
    }
    atualizarEstoque(marca, tipoId, qtd);
    mostrarMsg('Estoque atualizado com sucesso.', 'sucesso');
    novaQtd.value = '';
    if (marcaAdminSelecionada === marca) {
      renderListaPecasAdmin(marca);
    }
  });

  function renderBotoesMarcasAdmin() {
    gridMarcasAdmin.innerHTML = '';
    MARCAS.forEach(marca => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-marca';
      btn.textContent = getNomeMarca(marca);
      btn.dataset.marca = marca;
      btn.addEventListener('click', () => {
        marcaAdminSelecionada = marca;
        document.querySelectorAll('#gridMarcasAdmin .btn-marca').forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');
        renderListaPecasAdmin(marca);
      });
      gridMarcasAdmin.appendChild(btn);
    });
  }

  function renderListaPecasAdmin(marca) {
    listaPecasAdmin.innerHTML = '';
    const titulo = document.createElement('p');
    titulo.className = 'titulo-secao';
    titulo.textContent = `${getNomeMarca(marca)} – Quantidades atuais (edite pelo formulário acima)`;
    listaPecasAdmin.appendChild(titulo);

    const estoque = getEstoque();
    const pecas = estoque[marca] || {};

    TIPOS_PECAS.forEach(tipo => {
      const qtd = pecas[tipo.id] ?? 0;
      const item = document.createElement('div');
      item.className = 'item-peca';
      item.innerHTML = `
        <span class="nome">${tipo.nome}</span>
        <span class="qtd ${qtd === 0 ? 'zerado' : qtd <= 3 ? 'baixo' : ''}">Em estoque: ${qtd}</span>
        <div class="grupo-acoes">
          <button type="button" class="btn-atualizar" data-marca="${marca}" data-tipo="${tipo.id}">Usar no formulário</button>
        </div>
      `;
      listaPecasAdmin.appendChild(item);
    });

    listaPecasAdmin.querySelectorAll('.btn-atualizar').forEach(btn => {
      btn.addEventListener('click', function () {
        selMarca.value = this.dataset.marca;
        selPeca.value = this.dataset.tipo;
        const estoqueAtual = getEstoque();
        const qtd = estoqueAtual[this.dataset.marca]?.[this.dataset.tipo] ?? 0;
        novaQtd.value = qtd;
        novaQtd.focus();
      });
    });
  }

  preencherSelectMarca();
  preencherSelectPeca();
  renderBotoesMarcasAdmin();
})();
