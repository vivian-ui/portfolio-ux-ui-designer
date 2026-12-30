/* Carrega antes da página para evitar "piscar" o tema errado. */
document.documentElement.classList.add('js');
try {
  var salvo = localStorage.getItem('tema');
  if (salvo === 'light' || salvo === 'dark') document.documentElement.dataset.theme = salvo;
} catch (e) {}
