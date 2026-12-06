const canvas = document.querySelector('[data-die-roll-plots]');
const context = canvas.getContext('2d');

if (context) {
  const rollCount = 120;
  const rollsPerSecond = 12;
  const expectedValue = 3.5;
  const rolls = [];
  const averages = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visibleCount = reducedMotion.matches ? rollCount : 0;
  let sum = 0;
  let startTime;
  let width;
  let height;

  for (let index = 0; index < rollCount; index++) {
    const roll = 1 + Math.floor(6 * Math.random());
    rolls.push(roll);
    sum += roll;
    averages.push(sum / (index + 1));
  }

  function closerToMean(index) {
    return index > 0 && Math.abs(rolls[index] - expectedValue) < Math.abs(rolls[index - 1] - expectedValue);
  }

  function drawPlot(values, top, plotHeight, color, isHighlighted = index => index === visibleCount - 1) {
    const gutter = Math.min(64, width * 0.07);
    const plotWidth = width - 2 * gutter;
    const y = value => top + (6 - value) * plotHeight / 5;
    const x = index => gutter + index * plotWidth / (rollCount - 1);
    const meanY = y(expectedValue);

    context.beginPath();
    context.setLineDash([1, 5]);
    context.strokeStyle = '#788493';
    context.lineWidth = 1.2;
    context.moveTo(gutter, meanY);
    context.lineTo(width - gutter, meanY);
    context.stroke();
    context.setLineDash([]);

    if (visibleCount === 0) return;
    context.beginPath();
    context.moveTo(x(0), y(values[0]));
    for (let index = 1; index < visibleCount; index++) {
      context.lineTo(x(index), y(values[index]));
    }
    context.strokeStyle = color;
    context.lineWidth = 1.35;
    context.stroke();

    context.fillStyle = color;
    context.beginPath();
    for (let index = 0; index < visibleCount; index++) {
      const radius = isHighlighted(index) ? 2.8 : 1.55;
      const pointX = x(index);
      const pointY = y(values[index]);
      context.moveTo(pointX + radius, pointY);
      context.arc(pointX, pointY, radius, 0, 2 * Math.PI);
    }
    context.fill();
  }

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    drawPlot(rolls, height * 0.2, height * 0.27, '#4984ab', closerToMean);
    drawPlot(averages, height * 0.61, height * 0.27, '#398a72');
  }

  function resizeCanvas() {
    ({ width, height } = canvas.getBoundingClientRect());
    if (!width || !height) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    draw();
  }

  function animate(timestamp) {
    startTime ??= timestamp;
    const count = reducedMotion.matches ? rollCount
      : Math.min(rollCount, 1 + Math.floor((timestamp - startTime) * rollsPerSecond / 1000));
    if (count !== visibleCount) {
      visibleCount = count;
      draw();
    }
    if (visibleCount < rollCount) requestAnimationFrame(animate);
  }

  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  if (visibleCount < rollCount) requestAnimationFrame(animate);
}
