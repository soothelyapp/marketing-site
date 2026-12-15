'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import Snap from 'lenis/snap';
import { SEA_H, SEA_W, seaY } from '@/lib/sea';
import { mountRoam, type RoamHandle } from '@/lib/roam';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  The page's motion, in one place. Sections are server-rendered; this layer adds:
  smooth scroll (Lenis), the hero entrance, scroll reveals, the pinned breathing circle,
  the feature phone, the seas and Sooth in the corner.
  One shared feel: short rises, calm power/expo eases, reveals play once.
  Everything is created inside useGSAP, so it is reverted on unmount/route change; reduced
  motion gets a still page with the same content.
*/

export function Motion() {
  const pathname = usePathname();
  const router = useRouter();
  const lenisRef = useRef<Lenis | null>(null);
  const roamRef = useRef<RoamHandle | null>(null);

  // the corner companion is independent of GSAP; it persists across routes and refreshes its observers
  useEffect(() => {
    const h = mountRoam(
      () => lenisRef.current,
      (href) => router.push(href, { scroll: href !== '/#join' }),
    );
    roamRef.current = h;
    return () => {
      roamRef.current = null;
      h.destroy();
    };
  }, [router]);

  useEffect(() => {
    roamRef.current?.refresh();
  }, [pathname]);

  // Reset scroll to the top before the new page paints on every route change
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = document.querySelector('.nav');
    nav?.classList.remove('solid', 'away');
    if (reduce && window.location.hash.length > 1) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  // Smooth-scroll same-page hash links (e.g. /#join when already on /) without intercepting route links
  useEffect(() => {
    const onAnchor = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a[href]');
      if (!a || a.hasAttribute('download') || a.getAttribute('target') === '_blank') return;
      const url = new URL((a as HTMLAnchorElement).href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      if (url.hash.length > 1) {
        const el = document.querySelector(url.hash);
        if (!el) return;
        e.preventDefault();
        if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
        else el.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (window.scrollY > 0 && lenisRef.current) {
        e.preventDefault();
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      }
    };
    document.addEventListener('click', onAnchor, { capture: true });
    return () => document.removeEventListener('click', onAnchor, { capture: true });
  }, []);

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
  }, [pathname]);

  // nav: solid once you scroll, tucks away while you read down, returns when you scroll up
  useEffect(() => {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    let last = window.scrollY;
    nav.classList.toggle('solid', last > 30);
    nav.classList.remove('away');
    const onScroll = () => {
      const y = window.scrollY;
      nav.classList.toggle('solid', y > 30);
      nav.classList.toggle('away', y > 500 && y > last + 2);
      if (y < last - 2) nav.classList.remove('away');
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.classList.add('js');
      const cleanups: (() => void)[] = [];
      gsap.defaults({ ease: 'expo.out' });

      window.scrollTo(0, 0);

      /* smooth scroll: light lerp, follows the wheel closely */
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
      lenisRef.current = lenis;
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.on('scroll', ScrollTrigger.update);

      /* snap cleanly to the top of every top-level section without fighting pinned/long interiors or footer */
      const getSections = () => Array.from(document.querySelectorAll<HTMLElement>('main > section'));
      const snap = new Snap(lenis, {
        type: 'proximity',
        distanceThreshold: '50%',
        debounce: 320,
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      type Range = [number, number];
      let pausedRanges: Range[] = [];
      let footerFloor = Infinity;
      let clearSnaps: (() => void)[] = [];
      const syncSnapState = () => {
        const y = lenis.scroll;
        const inside = y > footerFloor || pausedRanges.some(([a, b]) => y > a && y < b);
        if (inside) snap.stop();
        else snap.start();
      };
      const rebuildSnap = () => {
        clearSnaps.forEach((remove) => remove());
        clearSnaps = [];

        const sections = getSections();
        const vh = window.innerHeight || 1;
        const pinned = ScrollTrigger.getAll().filter((st) => st.pin);
        const next: Range[] = [];
        footerFloor = Infinity;

        for (const sec of sections) {
          const pinSt = pinned.find((st) => st.trigger === sec || (st.trigger instanceof Node && sec.contains(st.trigger)));
          if (pinSt) {
            // Pinned sections only snap at their start; snap stays paused while scrubbing the pin.
            clearSnaps.push(snap.add(pinSt.start));
            next.push([pinSt.start + 16, pinSt.end + 16]);
            continue;
          }
          clearSnaps.push(snap.addElement(sec, { align: 'start' }));
          const top = sec.getBoundingClientRect().top + window.scrollY;
          const h = sec.offsetHeight;
          if (h > vh + 40) next.push([top + 16, top + h - vh * 0.55]);
        }

        const lastSec = sections[sections.length - 1];
        const footer = document.querySelector<HTMLElement>('footer');
        if (lastSec && footer) {
          const lastPin = pinned.find((st) => st.trigger === lastSec || (st.trigger instanceof Node && lastSec.contains(st.trigger)));
          const lastTop = lastPin ? lastPin.start : lastSec.getBoundingClientRect().top + window.scrollY;
          const footerTop = footer.getBoundingClientRect().top + window.scrollY;
          footerFloor = Math.max(lastTop + 24, footerTop - vh + 24);
        }

        pausedRanges = next;
        syncSnapState();
      };
      lenis.on('scroll', syncSnapState);
      ScrollTrigger.addEventListener('refresh', rebuildSnap);
      window.addEventListener('resize', rebuildSnap);

      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      root.classList.add('lenis');
      const onScrollTo = (e: Event) => {
        const d = (e as CustomEvent<number | { y: number; immediate?: boolean }>).detail;
        if (typeof d === 'number') lenis.scrollTo(d, { duration: 1.2 });
        else lenis.scrollTo(d.y, { immediate: d.immediate, force: true });
      };
      window.addEventListener('soothely:scrollto', onScrollTo);
      ScrollTrigger.config({ ignoreMobileResize: true });
      cleanups.push(() => {
        window.removeEventListener('soothely:scrollto', onScrollTo);
        ScrollTrigger.removeEventListener('refresh', rebuildSnap);
        window.removeEventListener('resize', rebuildSnap);
        lenis.off('scroll', syncSnapState);
        clearSnaps.forEach((remove) => remove());
        clearSnaps = [];
        snap.destroy();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        root.classList.remove('lenis', 'js');
      });

      /* create ScrollTriggers per section on the current page so adding sections stays isolated */
      const sections = getSections();
      for (const sec of sections) {
        if (sec.classList.contains('hero')) {
          gsap.timeline({ delay: 0.15 })
            .from(sec.querySelectorAll('h1 .w > span'), { yPercent: 110, duration: 1.3, stagger: 0.05, ease: 'power4.out' })
            .from(sec.querySelectorAll('.eyebrow, .lede, .hero-cta'), { y: 22, opacity: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 0.3)
            .from(sec.querySelectorAll('.hero-art'), { opacity: 0, scale: 0.95, duration: 1.6, ease: 'power3.out' }, 0.1);
          sec.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
            gsap.to(el, { y: () => -parseFloat(el.dataset.depth || '0') * 260, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
          });
          sec.querySelectorAll<HTMLElement>('.cloud').forEach((c, i) => {
            gsap.to(c, { x: i % 2 ? -40 : 46, duration: 9 + i * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          });
        }

        if (sec.classList.contains('feats')) {
          const shots = gsap.utils.toArray<HTMLElement>('.app-shot', sec);
          const items = gsap.utils.toArray<HTMLElement>('.feat', sec);
          const glow = sec.querySelector<HTMLElement>('.feats-glow');
          const phone = sec.querySelector<HTMLElement>('.feats-phone');
          const grid = sec.querySelector<HTMLElement>('.feats-grid');
          if (shots.length) {
            const GLOW = ['#E39B74', '#FEA77A', '#8E7FB0', '#6F86A6'];
            let cur = 0;
            gsap.set(shots, { autoAlpha: 0 });
            gsap.set(shots[0], { autoAlpha: 1 });
            const go = (i: number) => {
              if (i === cur) return;
              const dir = i > cur ? 1 : -1, from = shots[cur], to = shots[i];
              cur = i;
              items.forEach((x, j) => x.classList.toggle('on', j === i));
              gsap.killTweensOf([from, to]);
              gsap.to(from, { autoAlpha: 0, yPercent: -8 * dir, scale: 0.97, duration: 0.5, ease: 'power2.in' });
              gsap.fromTo(to, { autoAlpha: 0, yPercent: 10 * dir, scale: 1.02 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.8, ease: 'expo.out', delay: 0.12 });
              if (glow) gsap.to(glow, { backgroundColor: GLOW[i % GLOW.length], duration: 1.2, ease: 'power2.inOut' });
            };
            items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 60%', end: 'bottom 60%', onEnter: () => go(i), onEnterBack: () => go(i) }));
            if (phone && grid) {
              gsap.from(phone, { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: grid, start: 'top 85%', once: true } });
            }
          }
        }

        /* one reveal language: short rise, calm ease, once */
        sec.querySelectorAll<HTMLElement>('.sec-head .h2, .cta .display').forEach((h) => {
          gsap.from(h.querySelectorAll('.w > span'), { yPercent: 110, duration: 1.1, stagger: 0.045, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
        });
        sec.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.from(el, { y: 28, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
        });
        sec.querySelectorAll<HTMLElement>('[data-stagger]').forEach((g) => {
          gsap.from(g.children, { y: 22, opacity: 0, duration: 1, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 86%', once: true } });
        });
      }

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

      ScrollTrigger.sort();
      rebuildSnap();
      let cancelled = false;
      let hashRaf = 0;
      const initRaf = requestAnimationFrame(() => {
        if (cancelled) return;
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        if (window.location.hash.length > 1) {
          hashRaf = requestAnimationFrame(() => {
            if (cancelled) return;
            const target = document.getElementById(window.location.hash.slice(1));
            if (target) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
          });
        }
      });
      cleanups.push(() => {
        cancelled = true;
        cancelAnimationFrame(initRaf);
        cancelAnimationFrame(hashRaf);
      });
      return () => cleanups.forEach((f) => f());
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

    let active = true;
    const refresh = () => { if (active) ScrollTrigger.refresh(); };
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      active = false;
      window.removeEventListener('load', refresh);
    };
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
