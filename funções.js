const paginaAtual = location.pathname.split('/').pop() || 'principal.html';

document.querySelectorAll('nav a').forEach((link) => {
  if (link.getAttribute('href') === paginaAtual) {
    link.classList.add('ativo');
  }
});