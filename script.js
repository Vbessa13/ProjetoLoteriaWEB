// Mostra o botão flutuante do WhatsApp quando o botão da Mega da Virada sai da tela
document.addEventListener('DOMContentLoaded', () => {
  const zapFlutuante = document.querySelector('.zap-flutuante');
  const botaoVirada = document.querySelector('.botoes .btn-virada');
  if (!zapFlutuante || !botaoVirada) return;

  if (!('IntersectionObserver' in window)) {
    zapFlutuante.classList.add('visivel');
    return;
  }

  const observador = new IntersectionObserver(([entrada]) => {
    const passouDoBotao = !entrada.isIntersecting && entrada.boundingClientRect.top < 0;
    zapFlutuante.classList.toggle('visivel', passouDoBotao);
  });
  observador.observe(botaoVirada);
});
