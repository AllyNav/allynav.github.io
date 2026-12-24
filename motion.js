// Color bands connect the monochrome index to the individual case studies.
(() => {
  const root = document.documentElement;
  const replay = document.querySelector('#replay');
  let introTimer;
  let changing = false;
  let motionOff = reduce.matches;
  const clearIntro = () => {
    clearTimeout(introTimer);
    root.classList.remove('opening');
  };
  function intro() {
    clearIntro();
    if (motionOff || scrollY > 40) return;
    names.forEach((name, i) => name.style.setProperty('--delay', Math.min(10, i) * 92 + 'ms'));
    void index.offsetHeight;
    root.classList.add('opening');
    introTimer = setTimeout(clearIntro, 2200);
  }
  replay.addEventListener('click', intro);
  addEventListener('scroll', () => {
    if (scrollY > 40 && root.classList.contains('opening')) clearIntro();
  }, {passive:true});

  // Lift the headline words into their own masks without changing their accessible text.
  const group = document.querySelectorAll('.sheet h2');
  for (const heading of group) {
    let order = 0;
    function split(element) {
      for (const node of [...element.childNodes]) {
        if (node.nodeType !== Node.TEXT_NODE) { split(node); continue; }
        const pieces = document.createDocumentFragment();
        for (const token of node.textContent.split(/(\s+)/)) {
          if (!token.trim()) { pieces.append(token); continue; }
          const mask = add(pieces, 'span', 'word');
          const word = add(mask, 'span', '', token);
          word.style.setProperty('--delay', Math.min(order++,14)*38 + 'ms');
        }
        node.replaceWith(pieces);
      }
    }
    split(heading);
  }
  const blocks = document.querySelectorAll(
    '.sheet h2, .copy, .art, .feature, .about-copy, .featured-repo, .internship-feature, footer'
  );
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('onstage',entry.isIntersecting);
    }
  }, {rootMargin:'0px 0px -3% 0px'});
  blocks.forEach(node => observer.observe(node));

  function configureMotion() {
    motionOff = reduce.matches;
    root.classList.toggle('animate', !motionOff);
    replay.hidden = motionOff;
    if (motionOff) {
      clearIntro();
      document.querySelectorAll('.passage').forEach(node => node.getAnimations({subtree:true}).forEach(a => a.finish()));
    }
  }
  configureMotion();
  reduce.addEventListener('change',configureMotion);
  if (!location.hash || location.hash === '#top') intro();

  function enterRow(event) {
    if (event.pointerType === 'touch') return;
    const row = event.currentTarget;
    if (row.classList.contains('aim')) return;
    const rect = row.getBoundingClientRect();
    row.style.setProperty('--origin', event.clientY - rect.top < rect.height / 2 ? 'top' : 'bottom');
    row.classList.add('aim');
  }
  for (const row of names) {
    row.addEventListener('pointermove',enterRow);
    row.addEventListener('pointerleave',event => {
      const rect = row.getBoundingClientRect();
      row.style.setProperty('--origin', event.clientY - rect.top < rect.height/2 ? 'top' : 'bottom');
      row.classList.remove('aim');
    });
  }

  function moveTo(sheet) {
    if (location.hash !== '#' + sheet.id) history.pushState(null, '', '#' + sheet.id);
    window.scrollTo({top:sheet.getBoundingClientRect().top + scrollY, behavior:'instant'});
    sheet.focus({preventScroll:true});
    paint();
  }

  async function transition(row, sheet) {
    changing = true;
    clearIntro();
    const box = row.getBoundingClientRect();
    const layer = add(document.body,'div','passage');
    layer.setAttribute('aria-hidden','true');
    layer.style.background = row.style.getPropertyValue('--band');
    layer.style.color = row.style.getPropertyValue('--letter');
    const label = add(layer,'div','passage-title',row.querySelector('.project-title').textContent);
    label.style.top = box.top + 'px';
    label.style.transformOrigin = 'var(--gutter) center';
    const start = Math.max(0,box.top);
    const end = Math.max(0,innerHeight - box.bottom);
    const easing = 'cubic-bezier(.76,0,.18,1)';
    try {
      label.animate([{transform:'translateY(-.044em) scale(.9)',opacity:1},{transform:'translateY(-.58em) scale(1)',opacity:0}],
        {duration:450, easing,fill:'forwards'});
      await layer.animate([
        {clipPath:'inset('+start+'px 0 '+end+'px 0)'},
        {clipPath:'inset(0px 0 0px 0)'}
      ],{duration:510,easing,fill:'forwards'}).finished;
      moveTo(sheet);
      row.classList.remove('aim');
      await layer.animate([{opacity:1},{opacity:0}],{duration:230,easing:'ease-out'}).finished;
    } finally {
      layer.remove();
      changing = false;
    }
  }
  names.forEach(row => row.addEventListener('click',event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button || motionOff) return;
    const sheet = document.getElementById(row.hash.slice(1));
    if (!sheet) return;
    event.preventDefault();
    if (!changing) transition(row,sheet);
  }));

  // Restore the animated index after using the signature or the back link.
  for (const link of document.querySelectorAll('a[href="#top"]')) {
    link.addEventListener('click',ev => {
      if (motionOff || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      if (menu.open) menu.close();
      moveTo(document.querySelector('#top'));
      document.querySelector('.brand').focus({preventScroll:true});
      intro();
    });
  }
})();
