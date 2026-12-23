// Highlights the menu item for the section being read. Scrolling itself is plain links plus CSS.
const bar = document.getElementById('bar');
const links = [...bar.querySelectorAll('nav a')];
const sections = [...document.querySelectorAll('main > section[id], .closing > section[id]')];
const page = document.scrollingElement;
let target = null; // the section a click is scrolling to, so the highlight doesn't flicker past the ones between
let timer = 0;

function mark(id) {
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

function release(ms) {
  clearTimeout(timer);
  timer = setTimeout(() => { target = null; }, ms);
}

function update() {
  if (target) return release(140);
  const line = bar.offsetHeight + innerHeight * 0.3;
  let current = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) current = section.id;
  }
  const atEnd = page.scrollTop + innerHeight >= page.scrollHeight - 4;
  if (atEnd && page.scrollHeight > innerHeight + 4) current = sections.at(-1).id;
  mark(current);
}

function measure() {
  document.documentElement.style.setProperty('--bar', bar.offsetHeight + 'px');
  update();
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  target = link.hash.slice(1);
  mark(target);
  release(300);
});
addEventListener('scroll', update, { passive: true });
addEventListener('resize', measure);
measure();
