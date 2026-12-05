// Scrollspy adapted from https://www.bram.us/2020/01/10/smooth-scrolling-sticky-scrollspy-navigation/
const sidebar = document.querySelector('.sidebar');
const activationOffset = Math.max(0, Number(sidebar.dataset.activationOffset) || 0);
const siteHeader = document.getElementById('site-header');
const track = sidebar.querySelector('.sidebar-progress');
const bar = sidebar.querySelector('.sidebar-progress__bar');
const markers = sidebar.querySelector('.sidebar-markers');
const links = new Map(Array.from(sidebar.querySelectorAll('a[href^="#"]'),
  link => [link.getAttribute('href').slice(1), link]));

const sections = [];
const parents = [];

for (const heading of document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)[id]')) {
  while (parents.length && parents.at(-1).heading.tagName >= heading.tagName) {
    parents.pop();
  }
  const link = links.get(heading.id);
  const section = { heading, link, parent: parents.at(-1) };

  if (link) {
    section.marker = document.createElement('div');
    section.marker.className = 'sidebar-marker';
    markers.append(section.marker);
  }
  parents.push(section);
  sections.push(section);
}

let scrollRange;
let active;
let frame;

function updateLayout() {
  const headerBottom = siteHeader.getBoundingClientRect().bottom;
  document.documentElement.style.setProperty('--sidebar-top', `${headerBottom}px`);
  scrollRange = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const trackBox = track.getBoundingClientRect();
  const trackTop = trackBox.top - sidebar.getBoundingClientRect().top;

  for (const section of sections) {
    const headingScroll = section.heading.getBoundingClientRect().top + window.scrollY - headerBottom;
    section.trigger = Math.max(0, Math.min(scrollRange, headingScroll - activationOffset));
    if (section.marker) {
      const markerScroll = Math.max(0, Math.min(scrollRange, headingScroll));
      const fraction = scrollRange ? markerScroll / scrollRange : 0;
      section.marker.style.top = `${trackTop + fraction * trackBox.height}px`;
    }
  }
  updateProgress();
}

function updateProgress() {
  const scroll = Math.max(0, Math.min(scrollRange, window.scrollY));
  bar.style.height = `${scrollRange ? 100 * scroll / scrollRange : 0}%`;

  // Allow for fractional heading positions and integer scroll offsets.
  const current = sections.findLast(section => section.trigger <= scroll + 0.5);
  if (current === active) return;

  for (let section = active; section; section = section.parent) {
    section.link?.parentElement.classList.remove('active');
  }
  active?.marker?.classList.remove('sidebar-marker--current');

  active = current;
  for (let section = active; section; section = section.parent) {
    section.link?.parentElement.classList.add('active');
  }
  active?.marker?.classList.add('sidebar-marker--current');
}

window.addEventListener('scroll', () => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateProgress();
  });
}, { passive: true });

const layout = new ResizeObserver(updateLayout);
layout.observe(siteHeader);
layout.observe(document.querySelector('main'));
window.addEventListener('resize', updateLayout);
updateLayout();
