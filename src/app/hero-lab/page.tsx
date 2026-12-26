/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { FeelingScene } from '@/components/art/FeelingScene';
import { StoreBadges } from '@/components/StoreBadges';
import type { FeelingId } from '@/components/art/FeelingMark';
import './lab.css';

const F: [FeelingId, string][] = [['anxious', 'Anxious'], ['sad', 'Sad'], ['angry', 'Angry'], ['overwhelmed', 'Overwhelmed'], ['lonely', 'Lonely'], ['unsure', 'I’m not sure']];
const turtle = (id: string) => (id === 'lonely' ? '/brand/sooth-sleep.svg' : '/brand/sooth-swim.svg');

function Copy() {
  return (
    <div className="lab-copy">
      <h1 className="lab-h1">Guided audio for life’s difficult moments.</h1>
      <p className="lab-p">Tell Soothely how you feel and a calm voice will guide you through it, one step at a time.</p>
      <div className="lab-cta"><Link className="sm-btn" href="/#join">Join the Waitlist</Link><a className="sm-link" href="#how">See How It Works</a></div>
      <StoreBadges />
    </div>
  );
}
function Card({ id, label, style }: { id: FeelingId; label: string; style?: CSSProperties }) {
  return <li style={style}><FeelingScene id={id} /><img src={turtle(id)} alt="" /><span>{label}</span></li>;
}
function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="halo" cx="1060" cy="330" r="190" /><circle className="moon" cx="1060" cy="330" r="118" />
      <path className="h1" d="M0 560c150-90 250-110 390-40 110 54 190 40 300-26 130-78 250-60 380 14 130 72 240 44 370-28v320H0z" />
      <path className="h2" d="M0 650c180-70 320-50 470 4 180 64 330 40 480-20 170-68 330-54 490 16v150H0z" />
      <path className="h3" d="M0 728c230-56 430-44 650 0 260 50 520 36 790-26v98H0z" />
    </svg>
  );
}
export default function Lab() {
  return (
    <main>
      <section className="lab l1 mid"><Copy /><ul className="fan">{F.map(([id, l], i) => <Card key={id} id={id} label={l} style={{ '--i': i - 2.5 } as CSSProperties} />)}</ul></section>

      <section className="lab l2"><Hills /><Copy /><img className="l2-t" src="/brand/sooth-sleep.svg" alt="" /></section>

      <section className="lab l3"><Copy />
        <div className="arch"><svg viewBox="0 0 440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="292" cy="190" r="104" fill="#FFC7A3" opacity=".22" /><circle cx="292" cy="190" r="68" fill="#FFC7A3" />
          <path d="M0 380c70-60 130-60 210-14 90 50 150 30 230-26v260H0z" fill="#7A5C86" /><path d="M0 452c90-40 170-34 250 2 70 30 130 22 190-10v156H0z" fill="#453F70" /><path d="M0 520c120-34 280-34 440 0v80H0z" fill="#232B4C" />
        </svg><img src="/brand/sooth-sleep.svg" alt="" /></div></section>

      <section className="lab l4 mid"><FeelingScene id="overwhelmed" /><div className="lab-copy">
        <h1 className="ask">Feeling <em>overwhelmed?</em></h1>
        <p className="lab-p">Soothely is guided audio for life’s difficult moments. A calm voice takes you through it, one step at a time.</p>
        <ul className="words">{F.map(([id, l]) => <li key={id} className={id === 'overwhelmed' ? 'on' : undefined}>{l}</li>)}</ul>
        <div className="lab-cta"><Link className="sm-btn" href="/#join">Join the Waitlist</Link><a className="sm-link" href="#how">See How It Works</a></div></div></section>

      <section className="lab l5"><div className="panel"><i /><b /><Copy /><img src="/brand/sooth-swim.svg" alt="" />
        <svg viewBox="0 0 1300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70c210-90 420-60 640-8s450 40 660-32v170H0z" fill="#E08A5B" /><path d="M0 130c260-60 480-40 720-6s400 18 580-30v106H0z" fill="#7C4029" /></svg></div></section>

      <section className="lab l6"><Copy /><div className="wall"><ul>{[F[0], F[2], F[4]].map(([id, l]) => <Card key={id} id={id} label={l} />)}</ul><ul>{[F[1], F[3], F[5]].map(([id, l]) => <Card key={id} id={id} label={l} />)}</ul></div></section>
    </main>
  );
}
