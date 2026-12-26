/*
  Soothe, the corner companion (bottom-right). Tap for a small card (join, help); drag it and
  it springs home; it paddles while you scroll, naps when you're idle, says a line when a section with
  data-roam-say comes into view, and now and then says a gentle punch line.
  mountRoam() builds it and returns a cleanup that removes every listener, timer and observer, so React
  can mount and unmount it safely (StrictMode mounts twice in development).
*/
import { isChristmas } from './christmas';

type Lenisish = { scrollTo: (t: Element, o?: { offset?: number }) => void } | null;
export type RoamHandle = { destroy: () => void; refresh: () => void };

const QUIPS = [
  'Slow is still moving forward.',
  'Tiny steps count. Ask any turtle.',
  'No rush. I literally can’t rush.',
  'Unclench your jaw. I’ll wait.',
  'Feelings are weather. They pass.',
  'I carry my safe place everywhere. So can you.',
  'Shell yeah, you’re doing fine.',
  'You made it here. That already counts.',
  'Drink some water? I’ll wait right here.',
  'Breathe in… and out. Nice.',
  'Being gentle with yourself still counts.',
  'Rest is part of the work, not a reward.',
];
const MOVES: [string, number][] = [['is-look-l', 1800], ['is-look-r', 1800], ['is-wiggle', 1300], ['is-peek', 1700], ['is-stretch', 1500], ['is-spin', 1000], ['is-happy', 1800], ['is-nod', 1200], ['is-wave', 3400]];
const HEART = '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';

export function mountRoam(getLenis: () => Lenisish, navigate: (href: string) => void): RoamHandle {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} },
  };
  const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T & Element>(s) as T | null;
  const $$ = (s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<HTMLElement>(s));
  const isMobile = () => window.innerWidth <= 600;

  // everything we start, so cleanup can stop it
  const offs: (() => void)[] = [];
  const timers = new Set<number>();
  let alive = true;
  const later = (fn: () => void, ms: number) => { const id = window.setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms); timers.add(id); return id; };
  const stop = (id: number | undefined) => { if (id !== undefined) { clearTimeout(id); timers.delete(id); } };
  const on = (t: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => { t.addEventListener(type, fn, opts); offs.push(() => t.removeEventListener(type, fn, opts)); };

  const go = (t: Element | null) => {
    if (!t) return;
    const L = getLenis();
    if (L) L.scrollTo(t, { offset: -40 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const el = document.createElement('div');
  el.className = 'roam face-l is-hidden';
  const hat = isChristmas() ? '-xmas' : '';
  el.innerHTML =
    '<div class="roam-card" id="roam-card" role="dialog" aria-labelledby="roam-hi" hidden>' +
      '<button class="roam-x" type="button" aria-label="Close Soothe’s card"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>' +
      '<p class="rc-hi" id="roam-hi">Hi, I’m Soothe.</p>' +
      '<p class="rc-sub">Need a calm minute? I’m slow, so there’s no rush.</p>' +
      '<div class="rc-btns">' +
        '<button type="button" class="rc-btn alt" data-go="/#join">Join the early list</button>' +
      '</div>' +
      '<div class="rc-help">' +
        '<button type="button" class="rc-help-btn" aria-label="Get help now" aria-expanded="false" aria-controls="rc-help-links">' +
          '<span class="rc-help-dot" aria-hidden="true">!</span>' +
        '</button>' +
        '<div class="rc-help-links" id="rc-help-links" hidden>' +
          '<a href="tel:14416">Tele-MANAS <strong>14416</strong></a>' +
          '<a href="tel:112">Emergency <strong>112</strong></a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="roam-bubble" aria-live="polite"></div>' +
    '<button class="roam-me" type="button" aria-label="Soothe the turtle" aria-expanded="false" aria-controls="roam-card"><div class="roam-flip"><img class="roam-svg roam-side" src="/brand/sooth-swim' + hat + '.svg" alt="" width="1384" height="823"><img class="roam-svg roam-sleep" src="/brand/sooth-sleep' + hat + '.svg" alt="" width="1384" height="823"></div><span class="roam-shadow"></span></button>' +
    '<div class="roam-z" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></div>';
  document.body.appendChild(el);
  const me = $<HTMLButtonElement>('.roam-me', el)!;
  const bubble = $('.roam-bubble', el)!;
  const card = $('.roam-card', el)!;
  const helpBtn = $<HTMLButtonElement>('.rc-help-btn', card)!;
  const helpLinks = $('.rc-help-links', card)!;
  document.documentElement.classList.add('roam-on');

  /* ---------- small reactions ---------- */
  let sayT: number | undefined;
  let bubbleFromUser = false;
  function say(text: string, ms = 4000, fromUser = false) {
    if (!text || !card.hidden) return;
    if (isMobile() && !fromUser) return;
    bubbleFromUser = fromUser;
    bubble.textContent = text;
    el.classList.add('is-saying');
    stop(sayT);
    sayT = later(() => {
      el.classList.remove('is-saying');
      bubbleFromUser = false;
    }, isMobile() ? 3000 : ms);
  }
  on(window, 'resize', () => {
    if (isMobile() && !bubbleFromUser && el.classList.contains('is-saying')) {
      stop(sayT);
      el.classList.remove('is-saying');
    }
  }, { passive: true });
  function restart(c: string, ms: number) { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); later(() => el.classList.remove(c), ms); }
  const hop = () => { if (!reduce) restart('is-hop', 750); };
  const wave = () => restart('is-wave', 3400);
  const mood = (c: string, ms = 1600) => { if (!reduce) restart(c, ms); };
  function hearts(n: number) {
    if (reduce) return;
    for (let i = 0; i < n; i++) later(() => {
      const h = document.createElement('span');
      h.className = 'roam-heart';
      h.style.setProperty('--hx', `${(Math.random() * 30 - 15).toFixed(0)}px`);
      h.innerHTML = HEART;
      el.appendChild(h);
      later(() => h.remove(), 1500);
    }, i * 160);
  }

  /* ---------- the card ---------- */
  function setHelpOpen(open: boolean) {
    helpLinks.hidden = !open;
    helpBtn.setAttribute('aria-expanded', String(open));
  }
  function setCard(open: boolean, focus = false) {
    card.hidden = !open;
    me.setAttribute('aria-expanded', String(open));
    el.classList.toggle('is-open', open);
    if (!open) {
      setHelpOpen(false);
      return;
    }
    mood('is-happy', 2600);
    stop(sayT);
    el.classList.remove('is-saying');
    bubbleFromUser = false;
    wake();
    if (focus) ($('.rc-btn', card) || $('.roam-x', card))?.focus();
  }
  on(helpBtn, 'click', () => setHelpOpen(helpLinks.hidden));
  on($('.roam-x', card)!, 'click', () => { setCard(false); store.set('sooth-card', 'seen'); me.focus(); });
  $$('[data-go]', card).forEach((b) => on(b, 'click', () => {
    const target = b.getAttribute('data-go');
    setCard(false);
    store.set('sooth-card', 'seen');
    if (!target) return;
    if (target === '/#join') {
      const local = $('#join form') || $('#join');
      if (local && window.location.pathname === '/') { go(local); return; }
    } else if (target === '/safety') {
      const local = $('#safety');
      if (local && window.location.pathname === '/safety') { go(local); return; }
    }
    navigate(target);
  }));
  on(document, 'keydown', ((e: KeyboardEvent) => { if (e.key === 'Escape' && !card.hidden) { setCard(false); me.focus(); } }) as EventListener);
  on(document, 'pointerdown', ((e: PointerEvent) => { if (!card.hidden && !el.contains(e.target as Node)) setCard(false); }) as EventListener);

  /* ---------- tap, and drag-and-spring-home ---------- */
  let drag: { x: number; y: number; id: number; px?: number } | null = null;
  let dragged = false;
  on(me, 'pointerdown', ((e: PointerEvent) => { if (e.button) return; drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; dragged = false; }) as EventListener);
  on(window, 'pointermove', ((e: PointerEvent) => {
    wake();
    if (!drag || e.pointerId !== drag.id) return;
    let dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragged && Math.abs(dx) + Math.abs(dy) > 8) {
      dragged = true;
      try { me.setPointerCapture(drag.id); } catch {}
      el.classList.add('is-drag', 'is-moving');
      setCard(false);
    }
    if (dragged) {
      dx = Math.max(-window.innerWidth + 120, Math.min(20, dx));
      dy = Math.max(-window.innerHeight + 120, Math.min(20, dy));
      el.style.translate = `${dx}px ${dy}px`;
      if (drag.px !== undefined && Math.abs(dx - drag.px) > 2) el.classList.toggle('face-l', dx < drag.px);
      drag.px = dx;
    }
  }) as EventListener, { passive: true });
  const endDrag = () => {
    if (!drag) return;
    drag = null;
    if (!dragged) return;
    el.classList.remove('is-drag');
    el.style.translate = '';
    later(() => { el.classList.remove('is-moving'); el.classList.add('face-l'); hop(); say('Wheee! Home again.', 2600); }, reduce ? 0 : 650);
  };
  on(window, 'pointerup', endDrag);
  on(window, 'pointercancel', endDrag);
  on(me, 'click', () => {
    if (dragged) { dragged = false; return; }
    hop();
    if (isMobile()) {
      if (!card.hidden) { setCard(false); return; }
      if (el.classList.contains('is-saying')) { setCard(true, true); return; }
      qi = (qi + 1) % QUIPS.length;
      say(store.get('sooth-card') ? QUIPS[qi] : 'Hi, I’m Soothe. Tap again for help.', 3000, true);
      return;
    }
    setCard(card.hidden, true);
  });

  /* ---------- paddle while scrolling, nap when idle ---------- */
  let idleT: number | undefined, scrollT: number | undefined, sleeping = false, lastY = window.scrollY;
  function wake() {
    stop(idleT);
    if (sleeping) {
      sleeping = false;
      el.classList.remove('is-sleep');
      hop();
    }
    idleT = later(() => {
      if (!card.hidden || drag) return;
      sleeping = true;
      el.classList.add('is-sleep');
    }, 22000);
  }
  on(window, 'scroll', () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 2 && !reduce) {
      el.classList.add('is-moving');
      stop(scrollT);
      scrollT = later(() => { if (!drag) el.classList.remove('is-moving'); }, 260);
    }
    lastY = y;
    wake();
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4 && !el.dataset.bye) {
      el.dataset.bye = '1';
      wave();
      say('Thanks for stopping by. Be gentle with yourself.', 4500);
    }
  }, { passive: true });
  on(window, 'keydown', wake, { passive: true });
  on(window, 'touchstart', wake, { passive: true });

  /* section lines: each zone's line, once, when it comes into view */
  const seen = new Set<string>();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const s = e.target.getAttribute('data-roam-say');
    if (e.isIntersecting && s && !seen.has(s)) { seen.add(s); say(s); if (e.target.getAttribute('data-roam') === 'wave') wave(); }
  }), { threshold: 0.45 });
  const footerIo = new IntersectionObserver((es) => {
    const e = es[0];
    if (e) el.classList.toggle('is-footer', e.isIntersecting);
  }, { threshold: 0.12 });
  /* step aside while a big Soothe is already on screen */
  const twinIo = new IntersectionObserver((es) => es.forEach((e) => el.classList.toggle('is-away', e.isIntersecting)), { threshold: 0.3 });
  const observeZones = () => {
    io.disconnect();
    twinIo.disconnect();
    el.classList.remove('is-away');
    $$('[data-roam-twin]').forEach((z) => twinIo.observe(z));
    $$('[data-roam-say]').forEach((z) => io.observe(z));
    footerIo.disconnect();
    const foot = $('footer');
    if (foot) footerIo.observe(foot);
  };
  observeZones();
  offs.push(() => io.disconnect());
  offs.push(() => footerIo.disconnect());
  offs.push(() => twinIo.disconnect());

  /* page events */
  on(document, 'click', ((e: MouseEvent) => { if ((e.target as Element).closest?.('.chip')) hop(); }) as EventListener);
  on(window, 'soothely:joined', () => { wake(); hop(); hearts(6); wave(); say('Yay! You’re on the list. See you soon.', 4500); });

  /* blink, fidgets and punch lines while Soothe is idle */
  const blink = () => later(() => { el.classList.add('is-blink'); later(() => { el.classList.remove('is-blink'); blink(); }, 160); }, 2400 + Math.random() * 3000);
  blink();
  const fidget = () => later(() => {
    if (card.hidden && !sleeping && !drag && !el.classList.contains('is-moving')) {
      const [m, ms] = MOVES[Math.floor(Math.random() * MOVES.length)];
      mood(m, ms);
      if (m === 'is-happy') hearts(2);
    }
    fidget();
  }, 5000 + Math.random() * 5000);
  fidget();
  let qi = Math.floor(Math.random() * QUIPS.length), lastQuip = 0;
  function quip() {
    if (!card.hidden || sleeping || el.classList.contains('is-saying')) return;
    lastQuip = Date.now();
    qi = (qi + 1) % QUIPS.length;
    say(QUIPS[qi], 4200);
    mood(Math.random() < 0.5 ? 'is-nod' : 'is-happy', 1600);
  }
  const quipLoop = () => later(() => { if (Date.now() - lastQuip > 15000) quip(); quipLoop(); }, 22000 + Math.random() * 12000);
  quipLoop();
  on(me, 'mouseenter', () => { if (Date.now() - lastQuip > 6000) quip(); });

  /* arrive: pop in, wave hello; the card opens only when Soothe is tapped */
  later(() => {
    el.classList.remove('is-hidden');
    hop();
    wave();
    wake();
    later(() => {
      say('Hi, I’m Soothe. Tap me.', 3800);
    }, 1400);
  }, 900);

  return {
    refresh() {
      if (!alive) return;
      delete el.dataset.bye;
      observeZones();
    },
    destroy() {
      alive = false;
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
      offs.forEach((off) => off());
      el.remove();
      document.documentElement.classList.remove('roam-on');
    },
  };
}
