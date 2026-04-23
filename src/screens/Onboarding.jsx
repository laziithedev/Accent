import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import Btn from '../components/Btn';
import Badge from '../components/Badge';
import Chip from '../components/Chip';

const ALL_CATS = ['Fitness', 'Learning', 'Mindset', 'Routine', 'Work', 'Health'];
const RANKS    = [['Iron', '#A0A0C0'], ['Bronze', '#B07C50'], ['Silver', '#C0C8DC'], ['Gold', T.gold], ['Obsidian', T.blue]];

export default function Onboarding({ onComplete }) {
  const [step,    setStep]    = useState(0);
  const [name,    setName]    = useState('');
  const [cats,    setCats]    = useState(['Fitness']);
  const [animOut, setAnimOut] = useState(false);

  const next = () => {
    setAnimOut(true);
    setTimeout(() => { setStep(s => s + 1); setAnimOut(false); }, 220);
  };

  const finish = () => {
    localStorage.setItem('ascend-name', name || 'Jordan');
    localStorage.setItem('ascend-onboarded', '1');
    onComplete(name || 'Jordan');
  };

  const steps = [
    /* 0 — Splash */
    <div key="splash" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 28px', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 200, height: 200, background: 'rgba(79,110,247,0.12)', borderRadius: '50%', filter: 'blur(60px)' }} />
      <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${T.blue}33, ${T.teal}22)`, border: `1px solid ${T.blue}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, position: 'relative' }}>
        <TrendingUp size={32} color={T.blue} />
      </div>
      <div style={{ fontFamily: "'Syne'", fontSize: 40, fontWeight: 800, color: T.fg1, lineHeight: 1.05, marginBottom: 12, letterSpacing: '-0.03em' }}>Ascend</div>
      <div style={{ fontSize: 16, color: T.fg2, lineHeight: 1.6, marginBottom: 40, maxWidth: 260 }}>Don't just plan your day.<br />Build your discipline.</div>
      <Btn variant="primary" size="lg" full onClick={next}>Get started</Btn>
      <div style={{ fontSize: 12, color: T.fg4, marginTop: 14 }}>Already have an account? <span style={{ color: T.blue }}>Sign in</span></div>
    </div>,

    /* 1 — Name */
    <div key="name" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 28px' }}>
      <div style={{ marginBottom: 8 }}><Badge color={T.blue}>Step 1 of 3</Badge></div>
      <div style={{ fontFamily: "'Syne'", fontSize: 28, fontWeight: 800, color: T.fg1, marginBottom: 8, lineHeight: 1.1 }}>What should we call you?</div>
      <div style={{ fontSize: 14, color: T.fg3, marginBottom: 32 }}>Your rank is yours. Own it.</div>
      <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, marginBottom: 8, display: 'block' }}>Your name</label>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Jordan"
        style={{ width: '100%', background: T.s1, border: `1px solid ${name ? T.blue : 'rgba(255,255,255,0.10)'}`, borderRadius: 10, padding: '13px 16px', color: T.fg1, fontSize: 16, outline: 'none', fontFamily: "'DM Sans'", boxShadow: name ? `0 0 0 3px ${T.blue}22` : 'none', transition: 'all 150ms', marginBottom: 32 }} />
      <Btn variant="primary" size="lg" full onClick={next} disabled={!name.trim()}>Continue</Btn>
    </div>,

    /* 2 — Categories */
    <div key="cats" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '32px 28px' }}>
      <div style={{ marginBottom: 8 }}><Badge color={T.teal}>Step 2 of 3</Badge></div>
      <div style={{ fontFamily: "'Syne'", fontSize: 28, fontWeight: 800, color: T.fg1, marginBottom: 8, lineHeight: 1.1 }}>What do you want to improve?</div>
      <div style={{ fontSize: 14, color: T.fg3, marginBottom: 28 }}>Select all that apply.</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 'auto' }}>
        {ALL_CATS.map(c => {
          const active = cats.includes(c);
          return (
            <button key={c} onClick={() => setCats(p => active ? p.filter(x => x !== c) : [...p, c])}
              style={{ padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 500, fontFamily: "'DM Sans'", background: active ? T.blue + '22' : T.s1, color: active ? T.blue : T.fg2, border: active ? `1px solid ${T.blue}55` : '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 150ms', display: 'flex', alignItems: 'center', gap: 8 }}>
              {active && <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke={T.blue} strokeWidth="2.5"><polyline points="2,6 5,9 10,3" /></svg>}
              {c}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 32 }}>
        <Btn variant="primary" size="lg" full onClick={next} disabled={cats.length === 0}>Continue</Btn>
      </div>
    </div>,

    /* 3 — Rank intro */
    <div key="rank-intro" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 28px', textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: '25%', left: '50%', transform: 'translateX(-50%)', width: 160, height: 100, background: 'rgba(245,200,66,0.12)', borderRadius: '50%', filter: 'blur(50px)' }} />
      <div style={{ marginBottom: 8 }}><Badge color={T.gold}>Step 3 of 3</Badge></div>
      <div style={{ fontFamily: "'Syne'", fontSize: 28, fontWeight: 800, color: T.fg1, marginBottom: 8, lineHeight: 1.1 }}>Earn your rank</div>
      <div style={{ fontSize: 14, color: T.fg3, marginBottom: 32, maxWidth: 260, lineHeight: 1.6 }}>Stay consistent. Complete tasks. Build streaks. Your rank reflects your discipline — not your potential.</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, width: '100%' }}>
        {RANKS.map(([n, c]) => (
          <div key={n} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', border: `1.5px solid ${c}66`, background: c + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: "'Syne'", fontSize: 14, fontWeight: 800, color: c }}>{n[0]}</span>
            </div>
            <span style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: T.fg4 }}>{n}</span>
          </div>
        ))}
      </div>
      <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '14px 16px', textAlign: 'left', marginBottom: 32, width: '100%' }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: T.fg1, marginBottom: 4 }}>You start at Iron Tier</div>
        <div style={{ fontSize: 12, color: T.fg3 }}>Complete tasks consistently to climb the ranks.</div>
      </div>
      <Btn variant="gold" size="lg" full onClick={finish}>Start ascending</Btn>
    </div>,
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, background: T.bg, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', opacity: animOut ? 0 : 1, transform: animOut ? 'translateY(12px)' : 'translateY(0)', transition: 'all 220ms ease-in-out', overflow: 'hidden' }}>
        {steps[step]}
      </div>
      {step > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '16px 0 32px' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: i === step - 1 ? 20 : 6, height: 6, borderRadius: 3, background: i === step - 1 ? T.blue : T.s3, transition: 'all 250ms' }} />
          ))}
        </div>
      )}
    </div>
  );
}
