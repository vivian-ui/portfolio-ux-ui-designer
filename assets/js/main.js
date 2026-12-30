const raiz = document.documentElement;
const escuroSO = matchMedia('(prefers-color-scheme: dark)');

/* Tema */
const temaBtn = document.querySelector('.tema-btn');
const temaAtual = () => raiz.dataset.theme || (escuroSO.matches ? 'dark' : 'light');
const rotular = () => {
  const rotulo = temaAtual() === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro';
  temaBtn.setAttribute('aria-label', rotulo);
  temaBtn.title = rotulo;
};
temaBtn.hidden = false;
temaBtn.addEventListener('click', () => {
  raiz.dataset.theme = temaAtual() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
  rotular();
});
escuroSO.addEventListener('change', rotular);
rotular();

/* Menu móvel */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const abrir = (sim) => {
  menuBtn.setAttribute('aria-expanded', String(sim));
  menu.classList.toggle('aberto', sim);
};
menuBtn.hidden = false;
menuBtn.addEventListener('click', () => abrir(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrir(false); menuBtn.focus(); }
});

/* Copiar e-mail */
const copiar = document.getElementById('copiar');
const status = document.getElementById('status');
copiar.hidden = false;
copiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('vi_cunha@hotmail.com');
    status.textContent = '✓ E-mail copiado.';
    status.className = 'ok';
  } catch (e) {
    status.textContent = '⚠ Não foi possível copiar. Selecione o endereço acima.';
    status.className = 'erro';
  }
});

document.getElementById('ano').textContent = new Date().getFullYear();

/* Entrada suave: só esconde o que ainda está abaixo da tela */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const obs = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.remove('oculto'); obs.unobserve(i.target); }
  }));
  document.querySelectorAll('.card, .bloco, .contato').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('entrada', 'oculto'); obs.observe(el); }
  });
}
