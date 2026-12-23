'use client';

import { Fragment, useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

const LINE_1 = ["“You're", 'not', 'alone.'];
const LINE_2 = ["I'm", 'here', 'whenever', 'you', 'need', 'me.”'];

export function LampLight() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const coneRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const filterId = `lamp-pencil-${uid}`;
  const rimGradId = `lamp-rim-${uid}`;
  const bulbGradId = `lamp-bulb-${uid}`;
  const haloGradId = `lamp-halo-${uid}`;

  useEffect(() => {
    const sec = sectionRef.current;
    const svg = svgRef.current;
    const cone = coneRef.current;
    if (!sec || !svg || !cone) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sec.setAttribute('data-lamp', 'done');
      return;
    }

    const cordLines = Array.from(svg.querySelectorAll<SVGGeometryElement>('.sm-lamp-line--cord'));
    const bodyLines = Array.from(svg.querySelectorAll<SVGGeometryElement>('.sm-lamp-line--body'));
    const hatchLines = Array.from(svg.querySelectorAll<SVGGeometryElement>('.sm-lamp-line--hatch'));
    const allLines = [...cordLines, ...bodyLines, ...hatchLines];

    const shadeFill = svg.querySelector<SVGElement>('.sm-lamp-shade-fill');
    const warmParts = Array.from(svg.querySelectorAll<SVGElement>('.sm-lamp-warm'));
    const halo = svg.querySelector<SVGElement>('.sm-lamp-halo');
    const words = Array.from(sec.querySelectorAll<HTMLElement>('.sm-lamp-word'));
    const sig = sec.querySelector<HTMLElement>('.sm-lamp-sig');

    const measured = allLines.map((path) => {
      let len = 1;
      try {
        len = Math.max(1, path.getTotalLength());
      } catch {
        len = 1;
      }
      return { path, len };
    });

    const clearInline = () => {
      for (const { path } of measured) {
        path.style.removeProperty('stroke-dasharray');
        path.style.removeProperty('stroke-dashoffset');
      }
      shadeFill?.style.removeProperty('opacity');
      for (const el of warmParts) el.style.removeProperty('opacity');
      halo?.style.removeProperty('opacity');
      halo?.style.removeProperty('transform');
      cone.style.removeProperty('opacity');
      cone.style.removeProperty('transform');
      for (const w of words) {
        w.style.removeProperty('opacity');
        w.style.removeProperty('transform');
      }
      sig?.style.removeProperty('opacity');
      sig?.style.removeProperty('transform');
    };

    // Prepare initial hidden state.
    for (const { path, len } of measured) {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    }
    if (shadeFill) gsap.set(shadeFill, { opacity: 0 });
    if (warmParts.length) gsap.set(warmParts, { opacity: 0 });
    if (halo) gsap.set(halo, { opacity: 0, scale: 0.65, transformOrigin: '160px 205px' });
    gsap.set(cone, { xPercent: -50, x: 0, opacity: 0, scaleY: 0.06, transformOrigin: '50% 0%' });
    if (words.length) gsap.set(words, { opacity: 0, y: 10 });
    if (sig) gsap.set(sig, { opacity: 0, y: 6 });

    sec.setAttribute('data-lamp', 'wait');

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        sec.setAttribute('data-lamp', 'done');
        clearInline();
      },
    });

    // 1. Lamp lines draw in (~1.2s)
    if (cordLines.length) {
      tl.to(cordLines, { strokeDashoffset: 0, duration: 0.42, ease: 'power1.out' }, 0);
    }
    if (bodyLines.length) {
      tl.to(
        bodyLines,
        { strokeDashoffset: 0, duration: 0.72, stagger: 0.06, ease: 'power2.out' },
        0.22,
      );
    }
    if (hatchLines.length) {
      tl.to(
        hatchLines,
        { strokeDashoffset: 0, duration: 0.56, stagger: 0.04, ease: 'power2.out' },
        0.58,
      );
    }
    if (shadeFill) {
      tl.to(shadeFill, { opacity: 1, duration: 0.55, ease: 'sine.out' }, 0.68);
    }

    // 2. Bulb warms and light cone fades/grows downward from the lamp (~900ms)
    if (warmParts.length) {
      tl.to(warmParts, { opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, 1.15);
    }
    if (halo) {
      tl.to(halo, { opacity: 1, scale: 1, duration: 0.85, ease: 'sine.out' }, 1.18);
    }
    tl.to(
      cone,
      { xPercent: -50, x: 0, opacity: 1, scaleY: 1, duration: 0.9, ease: 'power2.out' },
      1.2,
    );

    // 3. Words fade in word by word, then signature
    if (words.length) {
      tl.to(
        words,
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.11, ease: 'power2.out' },
        1.88,
      );
    }
    if (sig) {
      tl.to(sig, { opacity: 1, y: 0, duration: 0.55, ease: 'sine.out' }, '>-0.08');
    }

    let started = false;
    const play = () => {
      if (started) return;
      started = true;
      sec.setAttribute('data-lamp', 'in');
      tl.play(0);
    };

    const rect = sec.getBoundingClientRect();
    const visiblePx = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    const ratio = rect.height > 0 ? visiblePx / rect.height : 0;
    if (ratio >= 0.4) {
      play();
      return () => {
        tl.kill();
        clearInline();
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.4)) {
          io.disconnect();
          play();
        }
      },
      { threshold: [0, 0.4] },
    );
    io.observe(sec);

    return () => {
      io.disconnect();
      tl.kill();
      clearInline();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="sm-lamp"
      aria-label="A quiet note from Soothe"
    >
      {/* Soft warm light cone expanding downward from the lamp opening */}
      <div ref={coneRef} className="sm-lamp-cone" aria-hidden="true">
        <div className="sm-lamp-cone-outer" />
        <div className="sm-lamp-cone-core" />
      </div>

      {/* Original hand-drawn hanging pendant lamp touching the top edge */}
      <svg
        ref={svgRef}
        className="sm-lamp-svg"
        viewBox="0 0 320 245"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="-12"
            y="-8"
            width="344"
            height="270"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="2"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <linearGradient id={rimGradId} x1="0" y1="174" x2="0" y2="236" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D66A2E" />
            <stop offset="52%" stopColor="#FEA77A" />
            <stop offset="100%" stopColor="#FFDDB6" />
          </linearGradient>

          <radialGradient id={bulbGradId} cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#FFFBEF" />
            <stop offset="55%" stopColor="#FFD58E" />
            <stop offset="100%" stopColor="#F5914E" />
          </radialGradient>

          <radialGradient id={haloGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD9A8" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#FEA77A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FEA77A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft halo bloom behind the glowing bulb */}
        <circle className="sm-lamp-halo" cx="160" cy="205" r="96" fill={`url(#${haloGradId})`} />

        <g filter={`url(#${filterId})`} strokeLinecap="round" strokeLinejoin="round">
          {/* Thin slightly organic cord starting right at the top edge */}
          <path
            className="sm-lamp-line sm-lamp-line--cord"
            d="M 160 0 C 158.5 30, 162.5 56, 159.2 84 C 158 96, 160.4 105, 160 112"
            stroke="var(--lamp-ink)"
            strokeWidth="2.1"
          />

          {/* Dark enamel shade body fill */}
          <path
            className="sm-lamp-shade-fill"
            d="M 145 113 C 145 111, 175 111, 175 113 L 176 129 C 202 135, 229 152, 250 176 C 259 186, 266 196, 270 205 C 242 184, 203 176, 160 176 C 117 176, 78 184, 50 205 C 54 196, 61 186, 70 176 C 91 152, 118 135, 144 129 Z"
            fill="var(--lamp-shade)"
          />

          {/* Glowing warm peach inner shade opening */}
          <ellipse
            className="sm-lamp-warm"
            cx="160"
            cy="205"
            rx="109"
            ry="29"
            fill={`url(#${rimGradId})`}
          />

          {/* Subtle inner rim shadow line for depth */}
          <path
            className="sm-lamp-warm"
            d="M 59 206 C 85 186, 121 179, 160 179 C 199 179, 235 186, 261 206"
            stroke="rgba(130, 52, 18, 0.28)"
            strokeWidth="1.2"
          />

          {/* Warm glowing bulb tucked inside the shade opening */}
          <ellipse
            className="sm-lamp-warm"
            cx="160"
            cy="204"
            rx="21"
            ry="22.5"
            fill={`url(#${bulbGradId})`}
          />
          <path
            className="sm-lamp-warm"
            d="M 152 195 C 154 202, 156 206, 160 206 C 164 206, 166 202, 168 195"
            stroke="rgba(186, 92, 32, 0.45)"
            strokeWidth="1.1"
          />

          {/* Hand-drawn outlines for socket cap, flared shade & opening rim */}
          <path
            className="sm-lamp-line sm-lamp-line--body"
            d="M 145 113 C 145 111, 175 111, 175 113 L 176 129 C 165 131, 155 131, 144 129 Z"
            stroke="var(--lamp-ink)"
            strokeWidth="2"
          />
          <path
            className="sm-lamp-line sm-lamp-line--body"
            d="M 144 129 C 118 135, 91 152, 70 176 C 61 186, 54 196, 50 205"
            stroke="var(--lamp-ink)"
            strokeWidth="2.1"
          />
          <path
            className="sm-lamp-line sm-lamp-line--body"
            d="M 176 129 C 202 135, 229 152, 250 176 C 259 186, 266 196, 270 205"
            stroke="var(--lamp-ink)"
            strokeWidth="2.1"
          />
          <ellipse
            className="sm-lamp-line sm-lamp-line--body"
            cx="160"
            cy="205"
            rx="110"
            ry="29"
            stroke="var(--lamp-ink)"
            strokeWidth="2"
          />
          <path
            className="sm-lamp-line sm-lamp-line--body"
            d="M 146 121 C 154 122.5, 166 122.5, 174 121"
            stroke="var(--lamp-ink)"
            strokeWidth="1.2"
          />

          {/* Light hand-drawn pencil hatching on the shade dome */}
          <path
            className="sm-lamp-line sm-lamp-line--hatch"
            d="M 118 148 L 106 164 M 104 156 L 88 176 M 90 166 L 74 188 M 78 178 L 66 194"
            stroke="var(--lamp-hatch)"
            strokeWidth="1.2"
          />
          <path
            className="sm-lamp-line sm-lamp-line--hatch"
            d="M 206 146 L 218 160 M 220 156 L 234 174 M 234 166 L 248 186"
            stroke="var(--lamp-hatch)"
            strokeWidth="1.1"
          />
        </g>
      </svg>

      {/* Soothe's quiet words centred inside the light cone */}
      <div className="sm-lamp-copy">
        <p className="sm-lamp-quote">
          <span className="sm-lamp-line-txt">
            {LINE_1.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && ' '}
                <span className="sm-lamp-word">{word}</span>
              </Fragment>
            ))}
          </span>
          <span className="sm-lamp-line-txt">
            {LINE_2.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && ' '}
                <span className="sm-lamp-word">{word}</span>
              </Fragment>
            ))}
          </span>
        </p>
        <p className="sm-lamp-sig">Soothe</p>
      </div>
    </section>
  );
}
