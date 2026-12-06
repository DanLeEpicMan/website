const canvas = document.querySelector('[data-random-walk]');
const context = canvas.getContext('2d');

if (context) {
  const stepCount = Math.floor(Number(canvas.dataset.stepCount));
  const configuredInterval = Number(canvas.dataset.stepInterval);
  const stepInterval = Number.isFinite(configuredInterval) && configuredInterval > 0 ? configuredInterval : 42;
  const variance = Number(canvas.dataset.variance);
  const deviation = Number.isFinite(variance) && variance >= 0 ? Math.sqrt(variance) : 1;
  const colors = ['#3b82b6', '#ad665f', '#4b967d', '#8c72b2', '#9d802e'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const walks = [createWalk()];
  let framePending = false;
  let width;
  let height;
  let plotScale;

  function createWalk(origin = null, color = null) {
    const points = [{ x: 0, y: 0 }];
    let minX = 0;
    let maxX = 0;
    let minY = 0;
    let maxY = 0;

    for (let step = 0; step < stepCount; step++) {
      // An isotropic Gaussian proposal adds an independent normal increment on each axis.
      const radius = deviation * Math.sqrt(-2 * Math.log(1 - Math.random()));
      const angle = 2 * Math.PI * Math.random();
      const previous = points[step];
      const x = previous.x + radius * Math.cos(angle);
      const y = previous.y + radius * Math.sin(angle);
      points.push({ x, y });
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }

    return { points, origin, color, minX, maxX, minY, maxY, visibleSteps: reducedMotion.matches ? stepCount : 0 };
  }

  function drawWalk({ points, origin, color, minX, maxX, minY, maxY, visibleSteps }) {
    const horizontalOffset = origin ? origin.x * width : width / 2 - (minX + maxX) * plotScale / 2;
    const verticalOffset = origin ? origin.y * height : height * 0.54 - (minY + maxY) * plotScale / 2;

    context.beginPath();
    context.moveTo(horizontalOffset, verticalOffset);
    for (let step = 1; step <= visibleSteps; step++) {
      const { x, y } = points[step];
      context.lineTo(horizontalOffset + x * plotScale, verticalOffset + y * plotScale);
    }
    context.strokeStyle = color ?? '#648da6';
    context.lineWidth = 1.15;
    context.stroke();

    context.fillStyle = color ?? '#3b91b8';
    context.beginPath();
    for (let step = 0; step <= visibleSteps; step++) {
      const { x, y } = points[step];
      const screenX = horizontalOffset + x * plotScale;
      const screenY = verticalOffset + y * plotScale;
      const radius = step === visibleSteps ? 3.8 : 1.7;
      context.moveTo(screenX + radius, screenY);
      context.arc(screenX, screenY, radius, 0, 2 * Math.PI);
    }
    context.fill();
  }

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    for (const walk of walks) drawWalk(walk);
  }

  function resizeCanvas() {
    ({ width, height } = canvas.getBoundingClientRect());
    if (!width || !height) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

    // Fit the automatic walk and use the same scale for all clicked walks.
    const { minX, maxX, minY, maxY } = walks[0];
    plotScale = Math.min(Math.min(width, height) / 32,
      width * 0.9 / Math.max(1, maxX - minX), height * 0.8 / Math.max(1, maxY - minY));
    draw();
  }

  function animate(timestamp) {
    framePending = false;
    let needsDraw = false;
    for (const walk of walks) {
      if (walk.visibleSteps >= stepCount) continue;
      walk.startTime ??= timestamp;
      const step = reducedMotion.matches ? stepCount
        : Math.min(stepCount, Math.floor((timestamp - walk.startTime) / stepInterval));
      if (step !== walk.visibleSteps) {
        walk.visibleSteps = step;
        needsDraw = true;
      }
    }
    if (needsDraw) draw();
    scheduleFrame();
  }

  function scheduleFrame() {
    if (!framePending && walks.some(walk => walk.visibleSteps < stepCount)) {
      framePending = true;
      requestAnimationFrame(animate);
    }
  }

  document.addEventListener('click', event => {
    if (!width || !height || document.documentElement.classList.contains('graphics-off')) return;
    if (event.target.closest('a, button, input, select, textarea, summary, [role="button"]')) return;
    if (window.getSelection()?.isCollapsed === false) return;

    const { left, top } = canvas.getBoundingClientRect();
    walks.push(createWalk({
      x: (event.clientX - left) / width,
      y: (event.clientY - top) / height,
    }, colors[walks.length % colors.length]));
    draw();
    scheduleFrame();
  });

  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  scheduleFrame();
}
