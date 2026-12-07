const canvas = document.querySelector('[data-monte-carlo-pi]');
const heading = document.querySelector('main h1');
const context = canvas.getContext('2d');

if (context && heading) {
  const sampleCount = Math.floor(Number(canvas.dataset.sampleCount));
  const configuredInterval = Number(canvas.dataset.sampleInterval);
  const sampleInterval = Number.isFinite(configuredInterval) && configuredInterval > 0 ? configuredInterval : 17;
  const insideColor = '#3b82b6';
  const outsideColor = '#c55854';
  const guideColor = '#788493';
  const points = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visibleCount = reducedMotion.matches ? sampleCount : 0;
  let hits = 0;
  let startTime;
  let width;
  let height;
  let axisY;
  let centerX;

  for (let index = 0; index < sampleCount; index++) {
    const x = 2 * Math.random() - 1;
    const y = 2 * Math.random() - 1;
    const inside = x * x + y * y <= 1;
    if (inside) hits++;
    points.push({ x, y, inside, hits });
  }

  function line(x1, y1, x2, y2) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  function dot(x, y, radius) {
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, 2 * Math.PI);
  }

  function drawNumberLine(center, y) {
    const halfWidth = Math.min(Math.min(center, width - center) * 0.86, 340);
    context.strokeStyle = guideColor;
    context.lineWidth = 1;
    line(center - halfWidth, y, center + halfWidth, y);
    context.setLineDash([1, 4]);
    line(center, y - 10, center, y + 6);
    context.setLineDash([]);
    context.fillStyle = guideColor;
    context.font = '700 12px system-ui, sans-serif';
    context.textAlign = 'center';
    context.fillText('π', center, y - 7);
    if (!visibleCount) return;

    const value = 4 * points[visibleCount - 1].hits / visibleCount;
    const estimateX = center + (value - Math.PI) * halfWidth / (Math.PI + 0.25);
    context.fillStyle = insideColor;
    context.beginPath();
    dot(estimateX, y, 3.5);
    context.fill();
    context.fillText('π', estimateX, y + 23);
    context.strokeStyle = insideColor;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(estimateX - 2.5, y + 13);
    context.lineTo(estimateX, y + 10.5);
    context.lineTo(estimateX + 2.5, y + 13);
    context.stroke();
  }

  function drawSamplingSquare(center, top, side) {
    const left = center - side / 2;
    context.strokeStyle = guideColor;
    context.lineWidth = 1;
    context.strokeRect(left, top, side, side);
    context.beginPath();
    context.arc(center, top + side / 2, side / 2, 0, 2 * Math.PI);
    context.stroke();

    const pointRadius = Math.max(1, Math.min(2.3, side / 150));
    for (const inside of [true, false]) {
      context.fillStyle = inside ? insideColor : outsideColor;
      context.beginPath();
      for (let index = 0; index < visibleCount; index++) {
        const point = points[index];
        if (point.inside === inside) {
          dot(center + point.x * side / 2, top + (1 + point.y) * side / 2, pointRadius);
        }
      }
      context.fill();
    }
  }

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const gap = Math.max(64, height * 0.11);
    const floor = height * 0.8;
    const availableWidth = 2 * Math.min(centerX, width - centerX);
    const side = Math.min(availableWidth * 0.78, floor - axisY - gap, 500);
    const squareTop = floor - side;
    drawNumberLine(centerX, axisY);
    if (side > 0) drawSamplingSquare(centerX, squareTop, side);
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    ({ width, height } = bounds);
    if (!width || !height) return;
    const title = heading.getBoundingClientRect();
    centerX = title.left + title.width / 2 - bounds.left;
    axisY = title.top + window.scrollY - 26;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineCap = 'round';
    draw();
  }

  function animate(timestamp) {
    startTime ??= timestamp;
    const count = reducedMotion.matches ? sampleCount
      : Math.min(sampleCount, 1 + Math.floor((timestamp - startTime) / sampleInterval));
    if (count !== visibleCount) {
      visibleCount = count;
      draw();
    }
    if (visibleCount < sampleCount) requestAnimationFrame(animate);
  }

  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  resize.observe(heading);
  if (visibleCount < sampleCount) requestAnimationFrame(animate);
}
