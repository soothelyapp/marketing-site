'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { SEA_H, SEA_W, seaY } from '@/lib/sea';
import { mountRoam } from '@/lib/roam';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  The page's motion, in one place. Sections are server-rendered; this layer adds:
  smooth scroll (Lenis), the hero entrance, scroll reveals, the pinned breathing circle,
  the sideways feature track, the day sky, the promises fill, the seas and Sooth in the corner.
  One shared feel: short rises, calm power/expo eases, reveals play once.
  Everything is created inside useGSAP, so it is reverted on unmount; reduced motion gets
  a still page with the same content.
*/

// The day sky follows the app's scenes: dawn, day, late afternoon, evening, night.
const SKY = [
  { s1: '#FEA77A', s2: '#E6E9EC', orb: '#FEA77A', x: 10, y: 58, h1: '#8E7FB0', h2: '#8E7FB0', stars: 0 },
  { s1: '#C6D3E1', s2: '#E6E9EC', orb: '#FFE3CC', x: 40, y: 10, h1: '#C6D3E1', h2: '#C6D3E1', stars: 0 },
  { s1: '#FEA77A', s2: '#8E7FB0', orb: '#FEA77A', x: 68, y: 42, h1: '#F2A08C', h2: '#26243F', stars: 0 },
  { s1: '#26243F', s2: '#26243F', orb: '#FFE3CC', x: 74, y: 18, h1: '#26243F', h2: '#26243F', stars: 0.6 },
  { s1: '#0E1424', s2: '#161E33', orb: '#FFE3CC', x: 46, y: 12, h1: '#161E33', h2: '#161E33', stars: 1 },
];

export function Motion() {
  const lenisRef = useRef<Lenis | null>(null);

  // the corner companion is independent of GSAP; it only needs smooth scroll for its buttons
  useEffect(() => mountRoam(() => lenisRef.current), []);

  // the seas: every layer slides on one clock, Sooth rides the crest under it
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stops: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('.nb-sea[data-sea]').forEach((s) => {
      const c = { base: +s.dataset.base!, amp: +s.dataset.amp!, f: +s.dataset.f! };
      const dur = Math.max(2000, ((Math.PI * 2 * c.f) / Math.max(0.2, +(s.dataset.speed || 0.8))) * 1000);
      const layers = s.querySelectorAll<SVGSVGElement>('svg');
      const ride = s.querySelector<HTMLElement>('.nb-ride');
      const t0 = performance.now();
      let raf = 0, visible = false;
      const frame = (now: number) => {
        const p = reduce ? 0 : ((now - t0) % dur) / dur;
        const W = s.clientWidth, H = s.clientHeight;
        layers.forEach((l) => { l.style.transform = `translate3d(${(-p * W).toFixed(1)}px,0,0)`; });
        if (ride) {
          const x = SEA_W / 2 + p * SEA_W, y = seaY(x, c), y2 = seaY(x + 8, c);
          const r = Math.max(-7, Math.min(7, ((Math.atan2(y2 - y, 8) * 180) / Math.PI) * 0.35));
          ride.style.transform = `translate3d(-50%,${((y * H) / SEA_H - ride.offsetHeight * 0.8).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg)`;
        }
        raf = visible && !reduce ? requestAnimationFrame(frame) : 0;
      };
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      });
      io.observe(s);
      frame(t0); // place Sooth on the water before the first scroll
      stops.push(() => { io.disconnect(); cancelAnimationFrame(raf); });
    });
    return () => stops.forEach((f) => f());
  }, []);

  // nav: solid once you scroll, tucks away while you read down, returns when you scroll up
  useEffect(() => {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle('solid', y > 30);
      nav.classList.toggle('away', y > 500 && y > last + 2);
      if (y < last - 2) nav.classList.remove('away');
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.classList.add('js');
      const cleanups: (() => void)[] = [];
      gsap.defaults({ ease: 'expo.out' });

      /* smooth scroll: light lerp, follows the wheel closely */
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      root.classList.add('lenis');
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as Element).closest?.('a[href^="#"]');
        const id = a?.getAttribute('href');
        if (!id || id.length < 2) return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -20, duration: 1.4 });
      };
      document.addEventListener('click', onAnchor);
      ScrollTrigger.config({ ignoreMobileResize: true });
      cleanups.push(() => {
        document.removeEventListener('click', onAnchor);
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        root.classList.remove('lenis', 'js');
      });

      /* hero entrance */
      gsap.timeline({ delay: 0.15 })
        .from('.hero h1 .w > span', { yPercent: 110, duration: 1.3, stagger: 0.05, ease: 'power4.out' })
        .from('.hero .eyebrow, .hero .lede, .hero .store, .hero-note', { y: 22, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.3)
        .from('.hero-art', { opacity: 0, scale: 0.95, duration: 1.6, ease: 'power3.out' }, 0.1)
        .from('.nav', { yPercent: -100, duration: 1.1, ease: 'power3.out' }, 0.2)
        .from('.scroll-cue span', { scaleY: 0, duration: 1.1 }, 0.9);
      gsap.to('.scroll-cue span', { scaleY: 0.3, transformOrigin: 'bottom', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2 });
      gsap.utils.toArray<HTMLElement>('.hero [data-depth]').forEach((el) => {
        gsap.to(el, { y: () => -parseFloat(el.dataset.depth || '0') * 260, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('.cloud').forEach((c, i) => {
        gsap.to(c, { x: i % 2 ? -40 : 46, duration: 9 + i * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });

      /* the feelings marquee follows the scroll direction */
      const track = document.querySelector('.marquee-track');
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 });
        ScrollTrigger.create({
          start: 0, end: 'max',
          onUpdate: (self) => {
            const dir = self.direction;
            const boost = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 700);
            gsap.to(loop, { timeScale: dir * boost, duration: 0.3, overwrite: true, onComplete: () => { gsap.to(loop, { timeScale: dir, duration: 1.2 }); } });
          },
        });
      }

      /* one reveal language: short rise, calm ease, once */
      gsap.utils.toArray<HTMLElement>('.sec-head .h2, .cta h2').forEach((h) => {
        gsap.from(h.querySelectorAll('.w > span'), { yPercent: 110, duration: 1.1, stagger: 0.045, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((g) => {
        gsap.from(g.children, { y: 22, opacity: 0, duration: 1, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 86%', once: true } });
      });

      /* breathe with us: pinned and scrubbed. in 4, hold 2, out 6 */
      const br = document.querySelector('.breathe');
      if (br) {
        const ph = br.querySelectorAll('.b-phase'), bars = br.querySelectorAll('.b-steps i');
        gsap.timeline({ defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: br, start: 'top top', end: '+=180%', pin: true, scrub: 0.6, anticipatePin: 1 } })
          .to('.b-orb', { scale: 1, duration: 4 }, 0)
          .to('.b-glow', { scale: 1.18, opacity: 1, duration: 4 }, 0)
          .to(bars[0], { scaleX: 1, duration: 4, ease: 'none' }, 0)
          .to(ph[0], { opacity: 0, y: -14, duration: 0.5 }, 3.7)
          .fromTo(ph[1], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 4)
          .to(bars[1], { scaleX: 1, duration: 2, ease: 'none' }, 4)
          .to('.b-orb', { scale: 1.03, duration: 2 }, 4)
          .to(ph[1], { opacity: 0, y: -14, duration: 0.5 }, 5.7)
          .fromTo(ph[2], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 6)
          .to('.b-orb', { scale: 0.62, duration: 6 }, 6)
          .to('.b-glow', { scale: 0.9, opacity: 0.6, duration: 6 }, 6)
          .to(bars[2], { scaleX: 1, duration: 6, ease: 'none' }, 6)
          .to('.b-ring', { rotation: 120, duration: 12, ease: 'none' }, 0);
      }

      /* the day sky follows the moment you are reading */
      const sky = document.querySelector<HTMLElement>('.sky');
      const moments = gsap.utils.toArray<HTMLElement>('.moment');
      if (sky && moments.length) {
        const grad = sky.querySelector('.sky-grad'), orb = sky.querySelector('.sky-orb');
        const time = sky.querySelector('.sky-time')!, label = sky.querySelector('.sky-label')!;
        const stars: HTMLElement[] = [];
        for (let i = 0; i < 46; i++) {
          const st = document.createElement('i');
          st.className = 'sky-star';
          st.style.left = `${Math.random() * 100}%`;
          st.style.top = `${Math.random() * 62}%`;
          sky.appendChild(st);
          stars.push(st);
        }
        const go = (i: number) => {
          const S = SKY[i], m = moments[i];
          moments.forEach((x, j) => x.classList.toggle('on', j === i));
          gsap.to(grad, { '--s1': S.s1, '--s2': S.s2, duration: 1.6, ease: 'power2.inOut' });
          gsap.to(orb, { color: S.orb, left: `${S.x}%`, top: `${S.y}%`, duration: 1.8, ease: 'power3.inOut' });
          gsap.to(sky, { '--h1': S.h1, '--h2': S.h2, duration: 1.6, ease: 'power2.inOut' });
          stars.forEach((st) => gsap.to(st, { opacity: S.stars * Math.random(), duration: 1.4 }));
          gsap.timeline()
            .to([time, label], { y: -16, opacity: 0, duration: 0.35, ease: 'power2.in' })
            .add(() => { time.textContent = m.dataset.time ?? ''; label.textContent = m.dataset.label ?? ''; })
            .fromTo([time, label], { y: 16 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06 });
        };
        moments.forEach((m, i) => ScrollTrigger.create({ trigger: m, start: 'top 62%', end: 'bottom 38%', onEnter: () => go(i), onEnterBack: () => go(i) }));
        moments[0].classList.add('on');
        // the stars are ours: remove them when this layer unmounts
        cleanups.push(() => stars.forEach((s) => s.remove()));
      }
      return () => cleanups.forEach((f) => f());
    });

    /* features: a sideways track on wide screens, phones rise in on small ones */
    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      const ft = document.querySelector<HTMLElement>('.feats-track');
      if (!ft) return;
      const dist = () => Math.max(0, ft.scrollWidth - window.innerWidth);
      const h = gsap.to(ft, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.feats', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>('.feat', ft).forEach((f, i) => {
        gsap.from(f.querySelector('.phone'), { y: 140, rotation: i % 2 ? 5 : -5, ease: 'power2.out', scrollTrigger: { trigger: f, containerAnimation: h, start: 'left 100%', end: 'left 45%', scrub: true } });
      });
    });
    mm.add('(max-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.phone').forEach((p) => {
        gsap.from(p, { y: 90, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 95%', once: true } });
      });
    });

    /* promises: the words fill in as you read */
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!document.querySelector('.promise-list')) return;
      gsap.to('.promise .pw', { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: '.promise-list', start: 'top 78%', end: 'bottom 52%', scrub: 1 } });
    });

    /* soft magnetic buttons where there is a mouse */
    mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const offs: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>('[data-magnet]').forEach((el) => {
        const qx = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, .5)' });
        const qy = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, .5)' });
        const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.22); qy((e.clientY - r.top - r.height / 2) * 0.3); };
        const leave = () => { qx(0); qy(0); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        offs.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      });
      return () => offs.forEach((f) => f());
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  });

  return null;
}
