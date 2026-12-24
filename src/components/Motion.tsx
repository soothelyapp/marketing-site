'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { SEA_H, SEA_W, seaY } from '@/lib/sea';
import { mountRoam, type RoamHandle } from '@/lib/roam';

gsap.registerPlugin(ScrollTrigger, useGSAP);

let navArrived = false;

/*
  The page's motion, in one place. Sections are server-rendered; this layer adds:
  smooth scroll (Lenis), the hero entrance, scroll reveals, the feature phone crossfade,
  the seas and Soothe in the corner.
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

  // Nav wave arrival: once per page load (not on client-side navigations), skipped under reduced motion.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navArrived) {
      root.classList.add('nav-arrived');
      return;
    }

    const nav = document.querySelector<HTMLElement>('.nav');
    if (!nav) {
      root.classList.add('nav-arrived');
      return;
    }

    const brand = nav.querySelector<HTMLElement>('.brand');
    const links = Array.from(nav.querySelectorAll<HTMLElement>('.nav-links > a'));
    const end = nav.querySelector<HTMLElement>('.nav-end');
    const all = [brand, ...links, end].filter((el): el is HTMLElement => Boolean(el));
    if (!all.length) {
      root.classList.add('nav-arrived');
      return;
    }

    if (brand) gsap.set(brand, { opacity: 0 });
    links.forEach((link, i) => {
      gsap.set(link, { opacity: 0, y: 10 + 6 * Math.sin(i * 0.9) });
    });
    if (end) gsap.set(end, { opacity: 0, y: 6 });
    root.classList.add('nav-arrived');

    const tl = gsap.timeline({
      onComplete: () => {
        navArrived = true;
        gsap.set(all, { clearProps: 'opacity,transform' });
      },
    });

    if (brand) {
      tl.to(brand, { opacity: 1, duration: 0.22, ease: 'sine.out' }, 0);
    }
    if (links.length) {
      tl.to(
        links,
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'sine.out' },
        0.08,
      );
    }
    if (end) {
      const endStart = links.length ? 0.08 + (links.length - 1) * 0.07 + 0.12 : 0.14;
      tl.to(end, { opacity: 1, y: 0, duration: 0.45, ease: 'sine.out' }, endStart);
    }

    return () => {
      tl.kill();
      gsap.set(all, { clearProps: 'opacity,transform' });
    };
  }, []);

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
    // Arriving from another page through a section link (/#faq): go to that section once it is laid out.
    const id = window.location.hash.slice(1);
    if (!id) return;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(el, { immediate: true, force: true });
      } else {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });
    return () => cancelAnimationFrame(raf);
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
        const go = () => {
          if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4, force: true });
          else el.scrollIntoView({ behavior: 'auto', block: 'start' });
        };
        // The open phone menu locks page scrolling; wait until this tap has closed it.
        if (document.documentElement.classList.contains('menu-open')) window.setTimeout(go, 60);
        else go();
        window.history.replaceState(window.history.state, '', url.hash);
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

  // the seas: every layer slides on one clock, Soothe rides the crest under it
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
      frame(t0); // place Soothe on the water before the first scroll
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

  // features phone: swap screenshot to match the row nearest the middle of the viewport
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>('.feats');
    if (!sec) return;
    const shots = Array.from(sec.querySelectorAll<HTMLElement>('.app-shot'));
    const items = Array.from(sec.querySelectorAll<HTMLElement>('.feat'));
    const glow = sec.querySelector<HTMLElement>('.feats-glow');
    if (!shots.length || !items.length) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GLOW = ['#E39B74', '#FEA77A', '#8E7FB0', '#6F86A6'];
    let cur = 0;

    items.forEach((x, j) => x.classList.toggle('on', j === 0));
    shots.forEach((s, j) => s.classList.toggle('on', j === 0));
    if (!reduce) {
      gsap.set(shots, { autoAlpha: 0 });
      gsap.set(shots[0], { autoAlpha: 1 });
    }

    const go = (i: number) => {
      if (i === cur || i < 0 || i >= shots.length) return;
      const from = shots[cur];
      const to = shots[i];
      cur = i;
      items.forEach((x, j) => x.classList.toggle('on', j === i));
      shots.forEach((s, j) => s.classList.toggle('on', j === i));
      if (reduce) {
        if (glow) glow.style.backgroundColor = GLOW[i % GLOW.length];
        return;
      }
      gsap.killTweensOf([from, to]);
      gsap.to(from, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' });
      gsap.fromTo(to, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.55, ease: 'power2.out' });
      if (glow) gsap.to(glow, { backgroundColor: GLOW[i % GLOW.length], duration: 1, ease: 'power2.inOut' });
    };

    const pickNearest = () => {
      const mid = window.innerHeight / 2;
      let best = cur;
      let bestDist = Infinity;
      items.forEach((it, idx) => {
        const r = it.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const dist = Math.abs((r.top + r.bottom) / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      go(best);
    };

    const io = new IntersectionObserver(pickNearest, {
      rootMargin: '-25% 0px -25% 0px',
      threshold: Array.from({ length: 11 }, (_, k) => k / 10),
    });
    items.forEach((it) => io.observe(it));
    return () => {
      io.disconnect();
      gsap.killTweensOf(shots);
    };
  }, [pathname]);

  useGSAP(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      root.classList.remove('motion-ok', 'js');
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      root.classList.add('motion-ok', 'js');
      const cleanups: (() => void)[] = [];
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      const popDur = 0.65;
      const fadeDur = 0.6;
      const easeOut = 'power3.out';
      gsap.defaults({ ease: 'expo.out' });

      window.scrollTo(0, 0);

      /* smooth scroll: light lerp, follows the wheel closely */
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
      lenisRef.current = lenis;
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.on('scroll', ScrollTrigger.update);

      const getSections = () => Array.from(document.querySelectorAll<HTMLElement>('main > section'));

      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      root.classList.add('lenis');
      const onScrollTo = (e: Event) => {
        const d = (e as CustomEvent<number | { y: number; immediate?: boolean }>).detail;
        if (typeof d === 'number') lenis.scrollTo(d, { duration: 1.2 });
        else lenis.scrollTo(d.y, { immediate: d.immediate, force: true });
      };
      const onMenu = (e: Event) => {
        const isOpen = Boolean((e as CustomEvent<{ open: boolean }>).detail?.open);
        if (isOpen) lenis.stop();
        else lenis.start();
      };
      window.addEventListener('soothely:scrollto', onScrollTo);
      window.addEventListener('soothely:menu', onMenu);
      ScrollTrigger.config({ ignoreMobileResize: true });
      cleanups.push(() => {
        window.removeEventListener('soothely:scrollto', onScrollTo);
        window.removeEventListener('soothely:menu', onMenu);
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        root.classList.remove('lenis');
      });

      const popIn = (target: gsap.TweenTarget, trigger: HTMLElement, opts?: { stagger?: number; delay?: number; duration?: number }) => {
        gsap.to(target, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: opts?.duration ?? popDur,
          stagger: opts?.stagger,
          delay: opts?.delay ?? 0,
          ease: easeOut,
          scrollTrigger: { trigger, start: 'top 92%', once: true },
        });
      };

      const fadeUp = (target: gsap.TweenTarget, trigger: HTMLElement, opts?: { stagger?: number; delay?: number }) => {
        gsap.to(target, {
          opacity: 1,
          y: 0,
          duration: fadeDur,
          stagger: opts?.stagger,
          delay: opts?.delay ?? 0,
          ease: easeOut,
          scrollTrigger: { trigger, start: 'top 92%', once: true },
        });
      };

      /* create ScrollTriggers per section on the current page so adding sections stays isolated */
      const sections = getSections();
      for (const sec of sections) {
        if (sec.classList.contains('hero')) {
          gsap.timeline({ delay: 0.08 })
            .to(sec.querySelectorAll('h1 .w > span'), { opacity: 1, y: 0, duration: isMobile ? 0.52 : 0.6, stagger: 0.04, ease: easeOut }, 0.04)
            .to(sec.querySelectorAll('.sm-hero-phone, .hero-art'), { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: easeOut }, 0)
            .to(sec.querySelectorAll('.sm-hero-right .lede, .sm-hero-cta, .sm-hero-right .sm-stores, .eyebrow'), { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: easeOut }, 0.18);
          sec.querySelectorAll<HTMLElement>('.cloud').forEach((c, i) => {
            gsap.to(c, { x: i % 2 ? -40 : 46, duration: 9 + i * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          });
        }

        if (sec.classList.contains('feats')) {
          const phone = sec.querySelector<HTMLElement>('.feats-phone');
          const grid = sec.querySelector<HTMLElement>('.feats-grid');
          if (phone && grid) {
            gsap.from(phone, { y: isMobile ? 36 : 80, opacity: 0, duration: 1.1, ease: easeOut, scrollTrigger: { trigger: grid, start: 'top 85%', once: true } });
          }
        }

        /* Display headings (h1 and h2, excluding hero which animates on load): word-by-word once */
        sec.querySelectorAll<HTMLElement>('.display:not(.sm-hero-h1):not(.sm-hero-line)').forEach((h) => {
          const words = h.querySelectorAll<HTMLElement>('.w > span');
          if (!words.length) return;
          gsap.to(words, {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.04,
            ease: easeOut,
            scrollTrigger: { trigger: h, start: 'top 92%', once: true },
          });
        });

        /* Grouped pop-ins (fade + scale 0.96 -> 1 + translateY 16 -> 0, ~70ms stagger, once) */
        sec.querySelectorAll<HTMLElement>('.sm-helps-visual').forEach((g) => {
          const items = g.querySelectorAll<HTMLElement>('.sm-phone-panel');
          if (items.length) popIn(items, g, { stagger: 0.07 });
        });
        sec.querySelectorAll<HTMLElement>('.sm-faq-list').forEach((g) => {
          const items = g.querySelectorAll<HTMLElement>('.sm-qa');
          if (items.length) popIn(items, g, { stagger: 0.07 });
        });
        sec.querySelectorAll<HTMLElement>('.sm-num-list').forEach((g) => {
          const items = g.querySelectorAll<HTMLElement>('.sm-num-row, .sm-cat-row');
          if (items.length) popIn(items, g, { stagger: 0.07 });
        });
        sec.querySelectorAll<HTMLElement>('.help-cols').forEach((g) => {
          const items = g.querySelectorAll<HTMLElement>('.help-col');
          if (items.length) popIn(items, g, { stagger: 0.07 });
        });
        sec.querySelectorAll<HTMLElement>('.sm-morning-tile').forEach((tile) => {
          popIn(tile, tile);
          const overlay = tile.querySelector<HTMLElement>('.sm-overlay-card');
          if (overlay) popIn(overlay, tile, { delay: 0.12 });
        });
        sec.querySelectorAll<HTMLElement>('.sm-safety-box').forEach((box) => {
          popIn(box, box);
          const rows = box.querySelectorAll<HTMLElement>('.sm-safety-rows li');
          if (rows.length) popIn(rows, box, { delay: 0.1, stagger: 0.07 });
        });

        /* Standalone pop-ins */
        sec.querySelectorAll<HTMLElement>(
          '.sm-sea-tile, .sm-why-card, .sm-join-card, .sm-close-cta, [data-pop]'
        ).forEach((el) => {
          popIn(el, el);
        });

        /* Simple fade-up for labels, metadata, body copy, and practice rows */
        sec.querySelectorAll<HTMLElement>('.sm-row-list').forEach((g) => {
          const rows = g.querySelectorAll<HTMLElement>('.sm-row');
          if (rows.length) fadeUp(rows, g, { stagger: 0.07 });
        });
        sec.querySelectorAll<HTMLElement>(
          '.sm-meta, .sm-page-intro > p, [data-reveal]'
        ).forEach((el) => {
          fadeUp(el, el);
        });
        sec.querySelectorAll<HTMLElement>('[data-stagger]').forEach((g) => {
          if (g.children.length) fadeUp(g.children, g, { stagger: 0.06 });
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
