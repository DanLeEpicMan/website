const canvas = document.querySelector('[data-brownian-paths]');
const context = canvas.getContext('2d');

if (context) {
  const steps = 240;
  const stepDeviation = 0.23 / Math.sqrt(steps);
  const colors = ['#3b82b6', '#ad665f', '#4b967d', '#8c72b2', '#9d802e'];
  const paths = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lowerSpeed = positiveSpeed(canvas.dataset.minSpeed, 0.22);
  const upperSpeed = positiveSpeed(canvas.dataset.maxSpeed, 0.55);
  const minSpeed = Math.min(lowerSpeed, upperSpeed);
  const maxSpeed = Math.max(lowerSpeed, upperSpeed);
  let duration = 0;
  let elapsed = 0;
  let startTime;
  let width;
  let height;

  function positiveSpeed(value, fallback) {
    const speed = Number(value);
    return Number.isFinite(speed) && speed > 0 ? speed : fallback;
  }

  function normalSample() {
    const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
    const angle = 2 * Math.PI * Math.random();
    return radius * Math.cos(angle);
  }

  for (let index = 0; index < Number(canvas.dataset.brownianPaths); index++) {
    const start = 0.1 + 0.8 * Math.random();
    const speed = minSpeed + (maxSpeed - minSpeed) * Math.random();
    const offsets = new Float64Array(steps + 1);
    let minimum = 0;
    let maximum = 0;
    for (let step = steps - 1; step >= 0; step--) {
      offsets[step] = offsets[step + 1] + stepDeviation * normalSample();
      minimum = Math.min(minimum, offsets[step]);
      maximum = Math.max(maximum, offsets[step]);
    }

    // Fit large excursions around the starting height so the right endpoint stays fixed.
    const compression = Math.max(1, -minimum / start, maximum / (1 - start));
    paths.push({ start, offsets, compression, speed });
    duration = Math.max(duration, 1 / speed);
  }

  function draw() {
    if (width === 0 || height === 0) return;
    context.clearRect(0, 0, width, height);

    for (const [index, { start, offsets, compression, speed }] of paths.entries()) {
      const end = steps * Math.min(1, elapsed * speed);
      if (end === 0) continue;

      const lastStep = Math.floor(end);
      context.beginPath();
      context.moveTo(0, height * (start + offsets[0] / compression));
      for (let step = 1; step <= lastStep; step++) {
        context.lineTo(width * step / steps, height * (start + offsets[step] / compression));
      }
      if (end > lastStep) {
        const offset = offsets[lastStep] + (end - lastStep) * (offsets[lastStep + 1] - offsets[lastStep]);
        context.lineTo(width * end / steps, height * (start + offset / compression));
      }
      context.strokeStyle = colors[index % colors.length];
      context.stroke();
    }
  }

  function resizeCanvas() {
    ({ width, height } = canvas.getBoundingClientRect());
    if (width === 0 || height === 0) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineWidth = 1.2;
    context.lineJoin = 'round';
    context.globalAlpha = 0.72;

    draw();
  }

  function animate(timestamp) {
    startTime ??= timestamp;
    elapsed = reducedMotion.matches ? duration : (timestamp - startTime) / 1000;
    draw();
    if (elapsed < duration) requestAnimationFrame(animate);
  }

  if (reducedMotion.matches) elapsed = duration;
  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  if (elapsed < duration) requestAnimationFrame(animate);
}
