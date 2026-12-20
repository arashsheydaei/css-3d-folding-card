const card = document.querySelector('#card');
const button = document.querySelector('#toggle');
const status = document.querySelector('#status');
const hoverCapable = matchMedia('(hover: hover) and (pointer: fine)');
let open = false;
function setOpen(value) {
  open = value;
  card.classList.toggle('open', value);
  card.style.setProperty('--top-angle', value ? '0deg' : '-158deg');
  card.style.setProperty('--bottom-angle', value ? '0deg' : '158deg');
  card.setAttribute('aria-expanded', String(value));
  card.setAttribute('aria-label', value ? 'بستن کارت پروژه' : 'باز کردن کارت پروژه');
  button.innerHTML = value ? 'کارت را ببند <span>↕</span>' : 'کارت را باز کن <span>↕</span>';
  status.textContent = value ? 'سه لایهٔ کارت باز شدند' : (hoverCapable.matches ? 'موس را روی کارت ببر' : 'کارت را لمس کن');
}
card.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && hoverCapable.matches) setOpen(true);
});
card.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && hoverCapable.matches) setOpen(false);
});
card.addEventListener('click', event => {
  if (event.pointerType === 'mouse' && hoverCapable.matches) return;
  setOpen(!open);
});
card.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setOpen(!open); }
});
button.addEventListener('click', () => setOpen(!open));
setOpen(false);
