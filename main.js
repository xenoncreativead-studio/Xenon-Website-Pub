(() => {
  const D = window.XENON || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Content from data.js ---------- */
  const c = D.contact || {};
  document.querySelectorAll('[data-fill]').forEach(el => { if (c[el.dataset.fill]) el.textContent = c[el.dataset.fill]; });

  const reel = document.getElementById('reel');
  if (reel && D.showreel) {
    const n = D.showreel.length;
    reel.innerHTML = D.showreel.map((it, i) => {
      const ry = n > 1 ? (14 - (28 * i) / (n - 1)).toFixed(1) : 0;
      const inner = `
        ${it.thumbnail ? `<img src="${esc(it.thumbnail)}" alt="${esc(it.title)}" loading="lazy">` : ''}
        ${it.isConcept ? '<span class="concept">CONCEPT</span>' : ''}
        ${it.videoUrl ? '<span class="play" aria-hidden="true"></span>' : ''}
        <div class="tile-in">
          ${it.thumbnail ? '' : `<p class="cap">${esc(it.hook)}</p>`}
          <span class="tile-cat">${esc(it.category)}</span>
          <h3 class="tile-title">${esc(it.title)}</h3>
          <div class="tile-meta"><span>${esc(it.format)}</span><span>${esc(it.language)}</span></div>
        </div>`;
      const cls = `tile${it.thumbnail ? '' : ' tone-' + esc(it.tone || 'blue')}`;
      const label = `${it.isConcept ? 'Concept: ' : ''}${it.title}, ${it.category}`;
      const tile = it.videoUrl
        ? `<a class="${cls}" style="--ry:${ry}deg" href="${esc(it.videoUrl)}" target="_blank" rel="noopener" aria-label="Watch ${esc(label)} (opens in a new tab)">${inner}</a>`
        : `<article class="${cls}" style="--ry:${ry}deg" aria-label="${esc(label)}">${inner}</article>`;
      return `<div class="tile-wrap reveal" style="--d:${i};--ry:${ry}deg">${tile}</div>`;
    }).join('');
  }

  const scripts = document.getElementById('scripts');
  if (scripts && D.scripts) {
    scripts.innerHTML = D.scripts.map((s, i) => `
      <article class="card script tilt reveal" style="--d:${i}">
        <div class="s-top">
          <div><h3>${esc(s.title)}</h3><p class="s-meta">${esc(s.meta)}</p></div>
          <span class="tag">CONCEPT</span>
        </div>
        <ol class="beats">
          ${s.beats.map(([beat, t, line]) => `<li><b>${esc(t)}</b><div><strong>${esc(beat)}</strong><p>${esc(line)}</p></div></li>`).join('')}
        </ol>
        ${s.alts && s.alts.length ? `<div class="alts"><strong>Hooks to test</strong>${s.alts.map(esc).join('<br>')}</div>` : ''}
      </article>`).join('');
  }

  const links = document.getElementById('contact-links');
  if (links) {
    const digits = (c.whatsapp || '').replace(/\D/g, '');
    const handle = (c.instagram || '').replace(/^\[?@?|\]$/g, '');
    const isPh = v => /^\[.*\]$/.test(v || '');
    const items = [
      { k: 'Email', v: c.email, href: isPh(c.email) ? '#contact' : `mailto:${c.email}`,
        icon: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>' },
      { k: 'WhatsApp', v: c.whatsapp, href: isPh(c.whatsapp) ? '#contact' : `https://wa.me/${digits}`,
        icon: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6l1-1.3 2 .9c-.2 1.2-1.2 2-2.4 1.9C10.6 15.3 8.4 13 8 9.7c-.1-1.2.7-2.2 1.9-2.4l.9 2z"/>' },
      { k: 'Instagram', v: c.instagram, href: isPh(c.instagram) ? '#contact' : `https://instagram.com/${handle}`,
        icon: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/>' }
    ];
    links.innerHTML = items.map(x => {
      const ext = x.href.startsWith('http');
      return `<a class="c-link" href="${esc(x.href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>
        <span class="ci"><svg viewBox="0 0 24 24" aria-hidden="true">${x.icon}</svg></span>
        <span><small>${x.k}</small><span>${esc(x.v)}</span></span></a>`;
    }).join('');
  }

  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Nav border on scroll ---------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal, .timeline');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('in'); io.unobserve(el);
        // once the rise-in finishes, hand the transform over to the hover tilt
        if (el.classList.contains('card')) {
          const d = parseFloat(getComputedStyle(el).transitionDelay) || 0;
          setTimeout(() => el.classList.remove('reveal'), 950 + d * 1000);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  }
  // cards become tiltable once revealed (keeps reveal and tilt transforms separate)
  document.querySelectorAll('.card').forEach(card => {
    if (!card.classList.contains('reveal')) card.classList.add('in');
  });

  /* ---------- Card 3D tilt + glow ---------- */
  if (finePointer && !reduce) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', `${(x - .5) * 10}deg`);
        card.style.setProperty('--rx', `${(.5 - y) * 8}deg`);
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Hero: scene follows the mouse ---------- */
  const rig = document.getElementById('rig');
  const hero = document.getElementById('hero');
  if (rig && finePointer && !reduce) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 22;
      ty = ((e.clientY - r.top) / r.height - .5) * -16;
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    const loop = () => {
      cx += (tx - cx) * .07; cy += (ty - cy) * .07;
      rig.style.setProperty('--ry', `${cx.toFixed(2)}deg`);
      rig.style.setProperty('--rx', `${cy.toFixed(2)}deg`);
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- Hero: electrons orbit the ellipses ---------- */
  const dots = ['A', 'B'].map(k => [document.getElementById('dot' + k), document.getElementById('dot' + k + 'g')]);
  if (dots[0][0] && !reduce) {
    const RX = 44, RY = 15, rot = -38 * Math.PI / 180;
    const pos = t => {
      const x = RX * Math.cos(t), y = RY * Math.sin(t);
      return [50 + x * Math.cos(rot) - y * Math.sin(rot), 50 + x * Math.sin(rot) + y * Math.cos(rot)];
    };
    const start = performance.now();
    const spin = now => {
      const t = (now - start) / 1000 * 0.9; // radians per second
      [[t, 0], [t + Math.PI, 1]].forEach(([a, i]) => {
        const [x, y] = pos(a);
        dots[i].forEach(el => { el.setAttribute('cx', x.toFixed(2)); el.setAttribute('cy', y.toFixed(2)); });
      });
      requestAnimationFrame(spin);
    };
    requestAnimationFrame(spin);
  }

  /* ---------- Marquee pause ---------- */
  const mq = document.querySelector('.marquee');
  const mqBtn = document.querySelector('.marquee-toggle');
  if (mqBtn) mqBtn.addEventListener('click', () => {
    const p = mq.classList.toggle('paused');
    mqBtn.setAttribute('aria-pressed', p);
    mqBtn.setAttribute('aria-label', p ? 'Play the scrolling strip' : 'Pause the scrolling strip');
    mqBtn.textContent = p ? '▶' : '❚❚';
  });
})();
