
(function () {
  const SENHA_ADMIN = 'oficina2025';  
  const STORAGE_AUTH = 'admin-oficina-auth';

  const telaLogin = document.getElementById('telaLogin');
  const conteudoAdmin = document.getElementById('conteudoAdmin');
  const formLogin = document.getElementById('formLogin');
  const senhaAdmin = document.getElementById('senhaAdmin');
  const erroLogin = document.getElementById('erroLogin');
  const btnSair = document.getElementById('btnSair');

  function estaAutorizado() {
    return sessionStorage.getItem(STORAGE_AUTH) === 'ok';
  }

  function mostrarConteudo() {
    window.adminAutorizado = true;
    if (telaLogin) telaLogin.style.display = 'none';
    if (conteudoAdmin) conteudoAdmin.style.display = 'block';
    window.dispatchEvent(new CustomEvent('adminAutorizado'));
  }

  function mostrarLogin() {
    window.adminAutorizado = false;
    if (telaLogin) telaLogin.style.display = 'flex';
    if (conteudoAdmin) conteudoAdmin.style.display = 'none';
  }

  function mostrarErro(msg) {
    if (erroLogin) {
      erroLogin.textContent = msg;
      erroLogin.style.display = 'block';
    }
  }

  function limparErro() {
    if (erroLogin) {
      erroLogin.textContent = '';
      erroLogin.style.display = 'none';
    }
  }

  if (estaAutorizado()) {
    mostrarConteudo();
  } else {
    mostrarLogin();
  }

  if (formLogin) {
    formLogin.addEventListener('submit', function (e) {
      e.preventDefault();
      limparErro();
      const senha = senhaAdmin && senhaAdmin.value ? senhaAdmin.value.trim() : '';
      if (senha === SENHA_ADMIN) {
        sessionStorage.setItem(STORAGE_AUTH, 'ok');
        if (senhaAdmin) senhaAdmin.value = '';
        mostrarConteudo();
      } else {
        mostrarErro('Senha incorreta. Tente novamente.');
      }
    });
  }

  if (btnSair) {
    btnSair.addEventListener('click', function () {
      sessionStorage.removeItem(STORAGE_AUTH);
      window.adminAutorizado = false;
      mostrarLogin();
      if (senhaAdmin) senhaAdmin.value = '';
      limparErro();
    });
  }
})();
