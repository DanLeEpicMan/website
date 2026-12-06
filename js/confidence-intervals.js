const canvas = document.querySelector('[data-confidence-intervals]');
const context = canvas.getContext('2d');

if (context) {
  const rowCount = 40;
  const sampleSize = 10;
  const trueMean = 0;
  // The 97.5th percentile of Student's t with nine degrees of freedom.
  const criticalValue = 2.2621571628540993;
  const rows = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let domain = 3.5;
  let visibleRows = reducedMotion.matches ? rowCount : 0;
  let startTime;
  let width;
  let height;

  function normalSample() {
    const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
    return trueMean + radius * Math.cos(2 * Math.PI * Math.random());
  }

  for (let row = 0; row < rowCount; row++) {
    const sample = Array.from({ length: sampleSize }, normalSample);
    const mean = sample.reduce((sum, value) => sum + value, 0) / sampleSize;
    const squaredDeviations = sample.reduce((sum, value) => sum + (value - mean) ** 2, 0);
    const standardError = Math.sqrt(squaredDeviations / (sampleSize * (sampleSize - 1)));
    const margin = criticalValue * standardError;
    const lower = mean - margin;
    const upper = mean + margin;
    const coversMean = lower <= trueMean && trueMean <= upper;
    domain = Math.max(domain, Math.abs(lower), Math.abs(upper), ...sample.map(Math.abs));
    rows.push({ sample, mean, lower, upper, coversMean });
  }

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);

    const center = width / 2;
    const x = value => center + Math.min(width * 0.46, 500) * value / domain;
    const rowGap = height * 0.82 / rowCount;
    const offset = Math.min(3, rowGap * 0.2);
    const pointRadius = Math.min(1.7, rowGap * 0.15);

    context.strokeStyle = '#788493';
    context.lineWidth = 1.2;
    context.setLineDash([1, 5]);
    context.beginPath();
    context.moveTo(center, 0);
    context.lineTo(center, height);
    context.stroke();

    for (let row = 0; row < visibleRows; row++) {
      const { sample, mean, lower, upper, coversMean } = rows[row];
      const y = height * 0.14 + (row + 0.5) * rowGap;
      context.beginPath();
      context.fillStyle = '#788493';
      for (const value of sample) {
        const pointX = x(value);
        context.moveTo(pointX + pointRadius, y + offset);
        context.arc(pointX, y + offset, pointRadius, 0, 2 * Math.PI);
      }
      context.fill();

      const color = coversMean ? '#4589b6' : '#d56a65';
      context.beginPath();
      context.strokeStyle = color;
      context.lineWidth = 1.55;
      context.setLineDash(coversMean ? [] : [4, 3]);
      context.moveTo(x(lower), y - offset);
      context.lineTo(x(upper), y - offset);
      context.stroke();

      const meanX = x(mean);
      context.beginPath();
      context.fillStyle = color;
      context.moveTo(meanX, y - offset * 2);
      context.lineTo(meanX + offset, y - offset);
      context.lineTo(meanX, y);
      context.lineTo(meanX - offset, y - offset);
      context.closePath();
      context.fill();
    }
  }

  function resizeCanvas() {
    ({ width, height } = canvas.getBoundingClientRect());
    if (!width || !height) return;
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineCap = 'round';
    draw();
  }

  function animate(timestamp) {
    startTime ??= timestamp;
    const count = reducedMotion.matches ? rowCount
      : Math.min(rowCount, 1 + Math.floor((timestamp - startTime) / 100));
    if (count !== visibleRows) {
      visibleRows = count;
      draw();
    }
    if (visibleRows < rowCount) requestAnimationFrame(animate);
  }

  resizeCanvas();
  const resize = new ResizeObserver(resizeCanvas);
  resize.observe(canvas);
  if (visibleRows < rowCount) requestAnimationFrame(animate);
}
