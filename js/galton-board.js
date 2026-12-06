const canvas = document.querySelector('[data-galton-board]');
const context = canvas.getContext('2d');

if (context) {
  const rows = 12;
  const dropCount = Math.floor(Number(canvas.dataset.ballCount));
  const releaseInterval = 0.03;
  const fallDuration = 3.8;
  const duration = (dropCount - 1) * releaseInterval + fallDuration;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const binCounts = new Array(rows + 1).fill(0);
  const drops = [];
  const dotsPerLayer = 5;
  let width;
  let height;
  let startTime;
  let elapsed = reducedMotion.matches ? duration : 0;

  for (let index = 0; index < dropCount; index++) {
    const route = [0];
    let rights = 0;
    for (let row = 0; row < rows; row++) {
      rights += Math.random() < 0.5 ? 0 : 1;
      route.push(rights - (row + 1) / 2);
    }
    drops.push({ route, slot: binCounts[rights]++, release: index * releaseInterval });
  }

  function dot(x, y, radius) {
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, 2 * Math.PI);
  }

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const center = width / 2;
    const binWidth = Math.min(width * 0.92, 880) / (rows + 1);
    const top = height * 0.12;
    const binTop = height * 0.75;
    const floor = height * 0.96;
    const rowGap = (binTop - top) / rows;
    const layers = Math.ceil(Math.max(...binCounts) / dotsPerLayer);
    const dotGap = Math.min(6, binWidth / (dotsPerLayer + 1), (floor - binTop) / (layers + 1));
    const radius = dotGap * 0.38;

    context.fillStyle = '#8794a6';
    context.beginPath();
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column <= row; column++) {
        dot(center + (column - row / 2) * binWidth, top + row * rowGap, Math.max(1, radius * 0.68));
      }
    }
    context.fill();

    const left = center - (rows + 1) * binWidth / 2;
    context.strokeStyle = '#8794a6';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(left, floor);
    context.lineTo(left + (rows + 1) * binWidth, floor);
    for (let bin = 0; bin <= rows + 1; bin++) {
      const x = left + bin * binWidth;
      context.moveTo(x, binTop);
      context.lineTo(x, floor);
    }
    context.stroke();

    context.fillStyle = '#3b91b8';
    context.beginPath();
    for (const { route, slot, release } of drops) {
      const age = elapsed - release;
      if (age < 0) break;

      const progress = Math.min(1, age / fallDuration) * (rows + 2);
      const segment = Math.min(rows + 1, Math.floor(progress));
      const fraction = progress - segment;
      const fall = fraction * (0.55 + 0.45 * fraction);

      if (segment === 0) {
        dot(center, -radius + fall * (top + radius), radius);
      } else if (segment <= rows) {
        const from = route[segment - 1];
        const to = route[segment];
        dot(center + (from + (to - from) * fraction) * binWidth,
          top + (segment - 1 + fall) * rowGap, radius);
      } else {
        const binCenter = center + route[rows] * binWidth;
        const offset = (slot % dotsPerLayer - (dotsPerLayer - 1) / 2) * dotGap;
        const landing = floor - (Math.floor(slot / dotsPerLayer) + 0.6) * dotGap;
        dot(binCenter + offset * fraction, binTop + (landing - binTop) * fall, radius);
      }
    }
    context.fill();
  }

  function resizeCanvas() {
    ({ width, height } = canvas.getBoundingClientRect());
    if (!width || !height) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    draw();
  }

  function animate(timestamp) {
    startTime ??= timestamp;
    elapsed = reducedMotion.matches ? duration : Math.min(duration, (timestamp - startTime) / 1000);
    draw();
    if (elapsed < duration) requestAnimationFrame(animate);
  }

  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  if (elapsed < duration) requestAnimationFrame(animate);
}
