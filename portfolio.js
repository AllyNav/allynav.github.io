const index = document.querySelector('#index');
const work = document.querySelector('#work');
const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-button');
const viewer = document.querySelector('#viewer');
const fullImage = viewer.querySelector('img');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const dimensions = {
  'assets/banner.webp': [1280, 640], 'assets/correlation.webp': [1000, 800],
  'assets/ratings.webp': [640, 480], 'assets/mail.webp': [1600, 1180],
  'assets/shift.webp': [1500, 1460], 'assets/response.webp': [1800, 1290],
  'assets/studio.svg': [880, 448]
};

function add(parent, tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}

function picture(parent, src, alt, className = '') {
  const button = add(parent, 'button', 'picture ' + className);
  button.setAttribute('aria-label', 'Enlarge image — ' + alt);
  button.setAttribute('aria-haspopup', 'dialog');
  const image = add(button, 'img');
  if (dimensions[src]) {
    [image.width, image.height] = dimensions[src];
    image.loading = 'lazy';
  }
  image.src = src;
  image.alt = alt;
  button.addEventListener('click', () => {
    fullImage.src = src;
    fullImage.alt = alt;
    viewer.showModal();
  });
}

function art(parent, p) {
  if (p.layout === 'translation') {
    parent.innerHTML = `<div class="papers">
      <div lang="en">Hello<span>English</span></div>
      <div lang="bn">নমস্কার<span lang="en">Bengali</span></div>
      <div lang="hi">नमस्ते<span lang="en">Hindi</span></div>
    </div>`;
  } else if (p.layout === 'review') {
    parent.innerHTML = `<div class="exercise" role="img" aria-label="An illustrated example of giving feedback on a math problem. Two methods give the same sum.">
      <b>1 + 2 + … + 100</b>
      <div>50 × (1 + 100)</div>
      <div>100 × 101 / 2</div>
      <strong>5,050</strong>
      <small>Two ways to get there.</small>
    </div>`;
  } else if (p.layout === 'vision') {
    const frame = add(parent, 'div', 'frame');
    const photo = add(frame, 'img');
    photo.width = 640;
    photo.height = 710;
    photo.src = p.image;
    photo.alt = p.alt;
    photo.loading = 'lazy';
    const label = add(parent, 'label', 'slider', 'Sharp');
    const slider = add(label, 'input');
    slider.type = 'range';
    slider.min = 0;
    slider.max = 100;
    slider.value = 0;
    slider.setAttribute('aria-label', 'Simulate image blur');
    label.append('Blurred');
    const level = add(parent, 'output', 'level');
    function update() {
      const value = Number(slider.value);
      photo.style.filter = 'blur(' + value / 8 + 'px)';
      level.textContent = 'Simulated blur · ' + value + '%';
    }
    slider.addEventListener('input', update);
    update();
  } else if (p.image) {
    picture(parent, p.image, p.alt || p.title);
    if (p.layout === 'charts') {
      picture(parent, 'assets/ratings.webp', 'Distribution of average ratings for books in the Goodreads dataset', 'second');
    }
  } else {
    add(parent, 'div', 'wordmark', p.title);
  }
}

const published = window.projects.filter(item => !item.draft);
for (const p of published) {
  const link = add(index, 'a', 'project-name');
  link.style.setProperty('--band', p.color || '#377fd3');
  link.style.setProperty('--letter', p.ink || '#080c16');
  const title = add(link, 'span', 'project-title', p.title);
  const role = add(link, 'span', 'role', p.category || 'View project');
  role.setAttribute('aria-hidden','true');
  link.href = '#' + p.id;
  const sheet = add(work, 'article', 'sheet ' + (p.layout || 'standard'));
  sheet.id = p.id;
  sheet.tabIndex = -1;
  sheet.setAttribute('aria-label', p.title);
  sheet.style.setProperty('--paper', p.color || '#377fd3');
  sheet.style.setProperty('--ink', p.ink || '#080c16');
  sheet.style.setProperty('--accent', p.accent || '#ffffff');
  const headline = add(sheet, 'h2', '', p.lead ? p.lead + ' ' : '');
  add(headline, 'em', '', p.focus || p.title);
  if (p.tail) headline.append(' ' + p.tail);
  const layout = add(sheet, 'div', 'composition');
  const artwork = add(layout, 'div', 'art');
  art(artwork, p);
  const content = add(layout, 'div', 'copy');
  add(content, 'p', '', p.story);
  if (p.detail) add(content, 'p', '', p.detail);
  if (p.link || p.paper) {
    const actions = add(content, 'div', 'actions');
    if (p.link) add(actions, 'a', '', (p.linkLabel || 'GitHub') + ' ↗').href = p.link;
    if (p.paper) add(actions, 'a', '', 'Paper ↗').href = p.paper;
  }
  if (p.layout === 'shift') {
    const band = add(sheet, 'div', 'feature');
    picture(band, 'assets/banner.webp', 'The original Harness Shift project banner');
    add(band, 'p', '', 'One task can move from planning to editing to verification. Each phase can follow its own rules.');
  }
}

// The index still works with native anchors when motion is disabled.
toggle.hidden = false;
toggle.addEventListener('click', () => menu.showModal());
for (const dialog of [menu, viewer]) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('.close, a')) dialog.close();
  });
}
const names = [...index.children];
const artworks = [...document.querySelectorAll('.art')];
const sections = [...document.querySelectorAll('.sheet')];
let scheduled = false;
function paint() {
  scheduled = false;
  const height = innerHeight;
  const intro = index.getBoundingClientRect();
  const line = names[0]?.offsetHeight || 90;
  document.body.classList.toggle('scrolled', intro.top < line * .5);
  const positions = names.map(name => name.getBoundingClientRect().top);
  const offsets = artworks.map(node => node.getBoundingClientRect());
  const marker = Math.max(40, innerWidth * .055);
  const active = sections.find(section => {
    const rect = section.getBoundingClientRect();
    return rect.top <= marker && rect.bottom > marker;
  });
  const ui = active && active.id !== 'harness-shift' ? getComputedStyle(active).color : '#fff';
  document.body.style.setProperty('--ui', ui);
  // Follow the first readable row with a long, graduated falloff.
  names.forEach((name, i) => {
    const distance = Math.min(7, Math.abs(positions[i] - Math.max(line * .48, intro.top)) / line);
    const value = Math.round(Math.max(62, 245 - 43 * distance + 2.15 * distance ** 2));
    name.style.setProperty('--tone', value);
  });
  offsets.forEach((rect, i) => {
    if (rect.bottom > -150 && rect.top < height + 150) {
      const progress = (rect.top + rect.height / 2 - height / 2) / height;
      artworks[i].style.setProperty('--drift', (reduce.matches ? 0 : Math.max(-1, Math.min(1, progress)) * 3.5) + 'vw');
    }
  });
}
function requestPaint() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(paint);
  }
}
addEventListener('scroll', requestPaint, {passive: true});
addEventListener('resize', requestPaint);
reduce.addEventListener('change', requestPaint);
document.fonts.ready.then(requestPaint);
paint();
