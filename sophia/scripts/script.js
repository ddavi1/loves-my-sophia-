// ======== ANIMAÇÃO DE ABRIR ========
document.querySelector('.title').addEventListener('click', () => {
  document.querySelector('.container').classList.add('open');
});

// ======== REINICIAR ========
document.querySelector('.close').addEventListener('click', () => {
  document.querySelector('.container').classList.remove('open');
});
