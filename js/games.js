const gameGrid = document.querySelector('[data-game-grid]');

gameGrid.addEventListener('click', event => {
  const toggle = event.target.closest('[data-game-toggle]');
  if (!toggle) return;

  const card = toggle.closest('.game-card');
  const front = card.querySelector('.game-card__front');
  const back = card.querySelector('.game-card__back');
  const flipped = card.classList.toggle('game-card--flipped');

  front.setAttribute('aria-expanded', String(flipped));
  if (flipped) {
    back.inert = false;
    back.querySelector('a').focus({ preventScroll: true });
    front.inert = true;
  } else {
    front.inert = false;
    front.focus({ preventScroll: true });
    back.inert = true;
  }
});

gameGrid.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) event.target.hidden = true;
}, true);

for (const cover of gameGrid.querySelectorAll('img')) {
  if (cover.complete && !cover.naturalWidth) cover.hidden = true;
}
