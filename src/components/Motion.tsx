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
  the feature phone, the seas and Sooth in the corner.
  One shared feel: short rises, calm power/expo eases, reveals play once.
  Everything is created inside useGSAP, so it is reverted on unmount; reduced motion gets
  a still page with the same content.
*/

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
      const onScrollTo = (e: Event) => {
        const d = (e as CustomEvent<number | { y: number; immediate?: boolean }>).detail;
        if (typeof d === 'number') lenis.scrollTo(d, { duration: 1.2 });
        else lenis.scrollTo(d.y, { immediate: d.immediate, force: true });
      };
      window.addEventListener('soothely:scrollto', onScrollTo);
      ScrollTrigger.config({ ignoreMobileResize: true });
      cleanups.push(() => {
        document.removeEventListener('click', onAnchor);
        window.removeEventListener('soothely:scrollto', onScrollTo);
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        root.classList.remove('lenis', 'js');
      });

      /* hero entrance */
      gsap.timeline({ delay: 0.15 })
        .from('.hero h1 .w > span', { yPercent: 110, duration: 1.3, stagger: 0.05, ease: 'power4.out' })
        .from('.hero .eyebrow, .hero .lede, .hero-cta', { y: 22, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.3)
        .from('.hero-art', { opacity: 0, scale: 0.95, duration: 1.6, ease: 'power3.out' }, 0.1)
        .from('.nav', { yPercent: -100, duration: 1.1, ease: 'power3.out' }, 0.2);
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
        const ph = br.querySelectorAll('.b-phase');
        gsap.timeline({ defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: br, start: 'top top', end: '+=180%', pin: true, scrub: 0.6, anticipatePin: 1 } })
          .to('.b-orb', { scale: 1, duration: 4 }, 0)
          .to('.b-glow', { scale: 1.18, opacity: 1, duration: 4 }, 0)
          .to(ph[0], { opacity: 0, y: -14, duration: 0.5 }, 3.7)
          .fromTo(ph[1], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 4)
          .to('.b-orb', { scale: 1.03, duration: 2 }, 4)
          .to(ph[1], { opacity: 0, y: -14, duration: 0.5 }, 5.7)
          .fromTo(ph[2], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 6)
          .to('.b-orb', { scale: 0.66, duration: 6 }, 6)
          .to('.b-glow', { scale: 0.9, opacity: 0.6, duration: 6 }, 6)
          .to('.b-ring', { rotation: 120, duration: 12, ease: 'none' }, 0);
      }

      ScrollTrigger.sort();
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cleanups.forEach((f) => f());
    });

    /* features: the phone stays put and its screen follows the copy you are reading */
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const shots = gsap.utils.toArray<HTMLElement>('.feats .app-shot');
      const items = gsap.utils.toArray<HTMLElement>('.feats .feat');
      const count = document.querySelector('.feats-count b');
      const glow = document.querySelector('.feats-glow');
      if (!shots.length) return;
      const GLOW = ['#E39B74', '#FEA77A', '#8E7FB0', '#6F86A6'];
      let cur = 0;
      gsap.set(shots, { autoAlpha: 0 });
      gsap.set(shots[0], { autoAlpha: 1 });
      const go = (i: number) => {
        if (i === cur) return;
        const dir = i > cur ? 1 : -1, from = shots[cur], to = shots[i];
        cur = i;
        items.forEach((x, j) => x.classList.toggle('on', j === i));
        if (count) count.textContent = String(i + 1).padStart(2, '0');
        gsap.killTweensOf([from, to]);
        gsap.to(from, { autoAlpha: 0, yPercent: -8 * dir, scale: 0.97, duration: 0.5, ease: 'power2.in' });
        gsap.fromTo(to, { autoAlpha: 0, yPercent: 10 * dir, scale: 1.02 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.8, ease: 'expo.out', delay: 0.12 });
        if (glow) gsap.to(glow, { backgroundColor: GLOW[i % GLOW.length], duration: 1.2, ease: 'power2.inOut' });
      };
      items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 60%', end: 'bottom 60%', onEnter: () => go(i), onEnterBack: () => go(i) }));
      gsap.from('.feats-phone', { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.feats-grid', start: 'top 85%', once: true } });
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
