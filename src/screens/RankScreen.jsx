import { useState, useEffect } from 'react';
import { Check, CheckCircle, Circle } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import Badge from '../components/Badge';
import ProgressBar from '../components/ProgressBar';
import Btn from '../components/Btn';
import LucideIcon from '../components/LucideIcon';

export const RANKS = [
  { id: 'iron',     name: 'Iron',     tier: 1, color: '#A0A0C0', desc: 'Beginning the climb.',          req: 'Complete 10 tasks'  },
  { id: 'bronze',   name: 'Bronze',   tier: 2, color: '#C0845A', desc: 'Building consistency.',         req: '7-day streak'       },
  { id: 'silver',   name: 'Silver',   tier: 3, color: '#C0C8DC', desc: 'Developing real habits.',       req: '30-day streak'      },
  { id: 'gold',     name: 'Gold',     tier: 4, color: '#F5C842', desc: 'Operating at high output.',     req: '100 tasks done', current: true },
  { id: 'obsidian', name: 'Obsidian', tier: 5, color: '#4F6EF7', desc: 'Elite — top performers only.', req: '365-day streak'     },
];

const BADGES = [
  { id: 'streak7',   label: '7-day streak',  icon: 'zap',          color: T.teal, earned: true  },
  { id: 'streak30',  label: '30-day streak',  icon: 'zap',          color: T.teal, earned: true  },
  { id: 'tasks100',  label: '100 tasks',      icon: 'check-square', color: T.blue, earned: true  },
  { id: 'perfectwk', label: 'Perfect week',   icon: 'calendar',     color: T.blue, earned: true  },
  { id: 'goldrank',  label: 'Gold rank',      icon: 'award',        color: T.gold, earned: true  },
  { id: 'obsidian',  label: 'Obsidian rank',  icon: 'star',         color: T.blue, earned: false },
  { id: 'streak100', label: '100-day streak', icon: 'zap',          color: T.gold, earned: false },
  { id: 'tasks500',  label: '500 tasks',      icon: 'layers',       color: T.gold, earned: false },
];

const MILESTONES = [
  ['7-day streak',   T.teal, true ],
  ['30-day streak',  T.teal, true ],
  ['100 tasks done', T.blue, true ],
  ['Perfect week',   T.blue, true ],
  ['Gold rank',      T.gold, true ],
  ['Obsidian rank',  T.blue, false],
];

function RankBadge({ rank, selected, onClick }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, padding: '10px 4px 8px', borderRadius: 10,
      border: selected ? `1.5px solid ${rank.color}66` : '1px solid rgba(255,255,255,0.05)',
      background: selected ? rank.color + '14' : T.s1,
      cursor: 'pointer', transition: 'all 150ms', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
    }}>
      <div style={{ width: 36, height: 36, borderRadius: '50%', border: `1.5px solid ${rank.color}${selected ? 'AA' : '44'}`, background: rank.color + '10', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: "'Syne'", fontSize: 14, fontWeight: 800, color: rank.color }}>{rank.name[0]}</span>
      </div>
      <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: selected ? rank.color : T.fg4 }}>{rank.name}</div>
    </button>
  );
}

export function RankUpOverlay({ onClose }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 50); }, []);
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, flexDirection: 'column', padding: 32 }} onClick={onClose}>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 240, height: 180, background: 'rgba(245,200,66,0.15)', borderRadius: '50%', filter: 'blur(60px)' }} />
      <div style={{ textAlign: 'center', position: 'relative', opacity: show ? 1 : 0, transform: show ? 'scale(1)' : 'scale(0.85)', transition: 'all 400ms cubic-bezier(0.34,1.56,0.64,1)' }}>
        <div style={{ width: 96, height: 96, borderRadius: '50%', border: `2px solid ${T.gold}`, background: T.gold + '1A', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${T.gold}55` }}>
          <span style={{ fontFamily: "'Syne'", fontSize: 44, fontWeight: 800, color: T.gold }}>G</span>
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: T.gold + '88', marginBottom: 6 }}>Rank up</div>
        <div style={{ fontFamily: "'Syne'", fontSize: 40, fontWeight: 800, color: T.gold, lineHeight: 1, marginBottom: 10 }}>Gold Tier</div>
        <div style={{ fontSize: 15, color: T.fg2, marginBottom: 8 }}>You've reached a new rank.</div>
        <div style={{ fontSize: 13, color: T.fg3, marginBottom: 36, lineHeight: 1.5 }}>Operating at high output.<br />Keep your streak alive.</div>
        <Btn variant="gold" size="lg" onClick={onClose} style={{ justifyContent: 'center', minWidth: 180 }}>Continue</Btn>
      </div>
    </div>
  );
}

export default function RankScreen({ onRankUp }) {
  const [selected, setSelected] = useState('gold');
  const sel = RANKS.find(r => r.id === selected);

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingBottom: 90 }}>
        <div style={{ padding: '0 24px 24px' }}>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: T.fg1, lineHeight: 1.1 }}>Rank</div>
            <div style={{ fontSize: 12, color: T.fg3, marginTop: 3 }}>5 tiers · climb through consistency</div>
          </div>

          {/* Spotlight */}
          <div style={{ background: T.s1, border: `1px solid ${sel.color}33`, borderRadius: 16, padding: '24px 20px', textAlign: 'center', marginBottom: 20, position: 'relative', overflow: 'hidden', boxShadow: sel.current ? `0 0 40px ${sel.color}18` : 'none' }}>
            <div style={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)', width: 160, height: 80, background: sel.color + '22', borderRadius: '50%', filter: 'blur(30px)' }} />
            <div style={{ width: 72, height: 72, borderRadius: '50%', border: `2px solid ${sel.color}77`, background: sel.color + '16', margin: '0 auto 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: sel.current ? `0 0 30px ${sel.color}44` : 'none', position: 'relative' }}>
              <span style={{ fontFamily: "'Syne'", fontSize: 30, fontWeight: 800, color: sel.color }}>{sel.name[0]}</span>
              {sel.current && (
                <div style={{ position: 'absolute', bottom: -2, right: -2, width: 18, height: 18, borderRadius: '50%', background: T.teal, border: `2px solid ${T.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={10} color={T.bg} />
                </div>
              )}
            </div>
            <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: sel.color, marginBottom: 4 }}>{sel.name} Tier</div>
            <div style={{ fontSize: 12, color: T.fg3, marginBottom: 6 }}>Tier {sel.tier} of 5</div>
            <div style={{ fontSize: 13, color: T.fg2, marginBottom: sel.current ? 14 : 0, lineHeight: 1.5 }}>{sel.desc}</div>
            {sel.current && <Badge color={sel.color}>Current rank</Badge>}
          </div>

          {/* Tier selector */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {RANKS.map(r => <RankBadge key={r.id} rank={r} selected={selected === r.id} onClick={() => setSelected(r.id)} />)}
          </div>

          {/* Progress to next */}
          <div style={{ background: T.s1, border: '1px solid rgba(245,200,66,0.2)', borderRadius: 12, padding: '16px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: T.fg2 }}>Progress to Obsidian</span>
              <span style={{ fontSize: 14, fontWeight: 800, fontFamily: "'Syne'", color: T.gold }}>88%</span>
            </div>
            <ProgressBar value={88} color={T.gold} height={8} glow />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 11, color: T.fg3 }}>Complete 5 more streaks</span>
              <button onClick={onRankUp} style={{ fontSize: 11, color: T.gold, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans'", fontWeight: 600 }}>Preview rank-up →</button>
            </div>
          </div>

          {/* Milestones */}
          <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2, marginBottom: 12 }}>Milestones</div>
          {MILESTONES.map(([label, color, earned]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', background: T.s1, border: `1px solid ${earned ? color + '22' : 'rgba(255,255,255,0.04)'}`, borderRadius: 9, marginBottom: 6, opacity: earned ? 1 : 0.4 }}>
              {earned ? <CheckCircle size={15} color={color} style={{ flexShrink: 0 }} /> : <Circle size={15} color={T.fg4} style={{ flexShrink: 0 }} />}
              <span style={{ fontSize: 13, fontWeight: earned ? 500 : 400, color: earned ? T.fg1 : T.fg3 }}>{label}</span>
              {earned && <Badge color={color} style={{ marginLeft: 'auto' }}>Earned</Badge>}
            </div>
          ))}

          {/* Badges */}
          <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2, margin: '20px 0 12px' }}>Badges</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
            {BADGES.map(b => (
              <div key={b.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '12px 8px', background: T.s1, border: `1px solid ${b.earned ? b.color + '22' : 'rgba(255,255,255,0.04)'}`, borderRadius: 10, opacity: b.earned ? 1 : 0.35 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: b.earned ? b.color + '18' : T.s2, border: `1px solid ${b.earned ? b.color + '44' : 'rgba(255,255,255,0.06)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LucideIcon name={b.icon} size={16} color={b.earned ? b.color : T.fg4} />
                </div>
                <span style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: b.earned ? T.fg2 : T.fg4, textAlign: 'center', lineHeight: 1.3 }}>{b.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
