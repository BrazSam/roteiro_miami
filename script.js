const buttons = document.querySelectorAll('.btn-comprovante');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    target.style.display = target.style.display === 'block' ? 'none' : 'block';
  });
});
