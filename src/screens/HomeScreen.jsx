import { Bell, Zap, Award, Calendar, Plus } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import RingProgress from '../components/RingProgress';
import ProgressBar from '../components/ProgressBar';
import Btn from '../components/Btn';

export default function HomeScreen({ userName, tasks, setScreen, onAddTask }) {
  const done       = tasks.filter(t => t.done).length;
  const pct        = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const todayTasks = tasks.slice(0, 3);

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingBottom: 90 }}>

        {/* Header */}
        <div style={{ padding: '4px 24px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color: T.fg3, marginBottom: 2 }}>Good morning</div>
            <div style={{ fontFamily: "'Syne'", fontSize: 28, fontWeight: 800, color: T.fg1, lineHeight: 1.1 }}>{userName}</div>
          </div>
          <div style={{ background: T.s2, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <Bell size={18} color={T.fg2} />
            <div style={{ position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: '50%', background: T.blue, border: `2px solid ${T.s2}` }} />
          </div>
        </div>

        {/* Hero — daily progress */}
        <div style={{ margin: '0 24px 20px', background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: '20px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <RingProgress size={88} stroke={9} value={pct} color={pct === 100 ? T.teal : T.blue}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Syne'", fontSize: 20, fontWeight: 800, color: pct === 100 ? T.teal : T.fg1, lineHeight: 1 }}>{pct}%</div>
            </div>
          </RingProgress>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Syne'", fontSize: 18, fontWeight: 700, color: T.fg1, marginBottom: 4, lineHeight: 1.2 }}>Today's progress</div>
            <div style={{ fontSize: 13, color: T.fg3, marginBottom: 12 }}>{done} of {tasks.length} tasks done</div>
            <Btn variant="subtle" size="sm" onClick={() => setScreen('tasks')}>View tasks</Btn>
          </div>
        </div>

        {/* Streak + Rank row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 24px', marginBottom: 20 }}>
          <div style={{ background: T.s1, border: '1px solid rgba(45,218,181,0.2)', borderRadius: 12, padding: '14px 14px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -10, right: -10, width: 50, height: 50, background: 'rgba(45,218,181,0.1)', borderRadius: '50%', filter: 'blur(16px)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Zap size={14} color={T.teal} />
              <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: T.fg3 }}>Streak</span>
            </div>
            <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: T.teal, lineHeight: 1 }}>14</div>
            <div style={{ fontSize: 10, color: T.fg3, marginTop: 3 }}>days in a row</div>
          </div>

          <div onClick={() => setScreen('rank')} style={{ background: T.s1, border: '1px solid rgba(245,200,66,0.2)', borderRadius: 12, padding: '14px 14px', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}>
            <div style={{ position: 'absolute', top: -10, right: -10, width: 50, height: 50, background: 'rgba(245,200,66,0.1)', borderRadius: '50%', filter: 'blur(16px)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <Award size={14} color={T.gold} />
              <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: T.fg3 }}>Rank</span>
            </div>
            <div style={{ fontFamily: "'Syne'", fontSize: 22, fontWeight: 800, color: T.gold, lineHeight: 1 }}>Gold</div>
            <div style={{ fontSize: 10, color: T.fg3, marginTop: 3 }}>Tier 4 of 5</div>
          </div>
        </div>

        {/* Today's tasks preview */}
        <div style={{ padding: '0 24px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2 }}>Today's tasks</div>
            <button onClick={() => setScreen('tasks')} style={{ fontSize: 12, color: T.blue, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans'", fontWeight: 500 }}>See all</button>
          </div>
          {todayTasks.map(t => (
            <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', background: T.s1, border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, marginBottom: 8, opacity: t.done ? 0.55 : 1, transition: 'opacity 150ms' }}>
              <div style={{ width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${t.done ? T.blue : 'rgba(255,255,255,0.18)'}`, background: t.done ? T.blue : 'transparent', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {t.done && <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="2,6 5,9 10,3" /></svg>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: t.done ? T.fg3 : T.fg1, textDecoration: t.done ? 'line-through' : 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</div>
                <div style={{ fontSize: 10, color: T.fg4, marginTop: 1 }}>{t.category}</div>
              </div>
              {t.streak && <Zap size={12} color={T.teal} style={{ flexShrink: 0 }} />}
            </div>
          ))}
          <button onClick={onAddTask} style={{ width: '100%', padding: '11px', borderRadius: 10, border: '1px dashed rgba(79,110,247,0.3)', background: 'transparent', color: T.fg4, fontSize: 13, fontFamily: "'DM Sans'", cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Plus size={14} /> Add task
          </button>
        </div>

        {/* Goals snapshot */}
        <div style={{ padding: '0 24px', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2 }}>Active goals</div>
            <button onClick={() => setScreen('goals')} style={{ fontSize: 12, color: T.blue, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans'", fontWeight: 500 }}>See all</button>
          </div>
          {[{ label: 'Run a 5K', pct: 68, color: T.teal }, { label: 'Read 12 books', pct: 33, color: T.blue }].map(g => (
            <div key={g.label} style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, padding: '12px 14px', marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: T.fg1 }}>{g.label}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: g.color }}>{g.pct}%</span>
              </div>
              <ProgressBar value={g.pct} color={g.color} height={5} />
            </div>
          ))}
        </div>

        {/* Calendar sync banner */}
        <div style={{ margin: '0 24px 16px', background: T.s1, border: '1px solid rgba(79,110,247,0.2)', borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ background: T.blue + '1A', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Calendar size={17} color={T.blue} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.fg1 }}>3 events synced</div>
            <div style={{ fontSize: 11, color: T.fg3 }}>Google Calendar · updated just now</div>
          </div>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: T.teal, boxShadow: `0 0 6px ${T.teal}` }} />
        </div>

      </div>
    </div>
  );
}
