import { useState } from 'react';
import { Plus, CheckCircle, Circle } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import Badge from '../components/Badge';
import ProgressBar from '../components/ProgressBar';
import Chip from '../components/Chip';
import Sheet from '../components/Sheet';
import Btn from '../components/Btn';

export const initialGoals = [
  { id: 1, title: 'Run a 5K',                      category: 'Fitness',  type: 'long',  pct: 68, tasks: 12, tasksDone: 8,  dueLabel: 'Jun 2026' },
  { id: 2, title: 'Read 12 books this year',        category: 'Learning', type: 'long',  pct: 33, tasks: 12, tasksDone: 4,  dueLabel: 'Dec 2026' },
  { id: 3, title: 'Meditate every day this month',  category: 'Mindset',  type: 'short', pct: 80, tasks: 30, tasksDone: 24, dueLabel: 'Apr 30'   },
  { id: 4, title: 'No junk food for 2 weeks',       category: 'Health',   type: 'short', pct: 50, tasks: 14, tasksDone: 7,  dueLabel: 'Apr 29'   },
  { id: 5, title: 'Finish online Python course',    category: 'Work',     type: 'long',  pct: 20, tasks: 20, tasksDone: 4,  dueLabel: 'May 2026' },
];

const CAT_COLORS = { Fitness: T.teal, Learning: T.blue, Mindset: '#A87EF7', Health: T.teal, Work: T.blue, Routine: T.fg2 };

function GoalCard({ goal, onClick }) {
  const color = CAT_COLORS[goal.category] || T.blue;
  return (
    <div onClick={onClick} style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '16px', marginBottom: 12, cursor: 'pointer', transition: 'background 150ms' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: T.fg1, marginBottom: 4, lineHeight: 1.3 }}>{goal.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Badge color={color}>{goal.category}</Badge>
            <span style={{ fontSize: 10, color: T.fg4 }}>Due {goal.dueLabel}</span>
          </div>
        </div>
        <div style={{ fontFamily: "'Syne'", fontSize: 22, fontWeight: 800, color, marginLeft: 12, flexShrink: 0 }}>{goal.pct}%</div>
      </div>
      <ProgressBar value={goal.pct} color={color} height={5} />
      <div style={{ fontSize: 11, color: T.fg4, marginTop: 7 }}>{goal.tasksDone} of {goal.tasks} milestones complete</div>
    </div>
  );
}

function GoalDetailSheet({ goal, onClose }) {
  const color      = CAT_COLORS[goal.category] || T.blue;
  const milestones = Array.from({ length: goal.tasks }, (_, i) => ({ id: i + 1, label: `Milestone ${i + 1}`, done: i < goal.tasksDone }));
  return (
    <Sheet title={goal.title} onClose={onClose}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Badge color={color}>{goal.category}</Badge>
          <Badge color={T.fg3}>{goal.type === 'long' ? 'Long-term' : 'Short-term'}</Badge>
          <span style={{ fontSize: 11, color: T.fg4, marginLeft: 'auto' }}>Due {goal.dueLabel}</span>
        </div>
        <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '16px', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: T.fg2 }}>Overall progress</span>
            <span style={{ fontSize: 14, fontWeight: 800, fontFamily: "'Syne'", color }}>{goal.pct}%</span>
          </div>
          <ProgressBar value={goal.pct} color={color} height={8} glow />
          <div style={{ fontSize: 11, color: T.fg4, marginTop: 8 }}>{goal.tasksDone} of {goal.tasks} milestones</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: T.fg2, marginBottom: 10 }}>Milestones</div>
        {milestones.slice(0, 8).map(m => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: m.done ? T.s1 : 'transparent', border: `1px solid ${m.done ? color + '22' : 'rgba(255,255,255,0.04)'}`, borderRadius: 8, marginBottom: 6, opacity: m.done ? 1 : 0.5 }}>
            {m.done ? <CheckCircle size={14} color={color} style={{ flexShrink: 0 }} /> : <Circle size={14} color={T.fg4} style={{ flexShrink: 0 }} />}
            <span style={{ fontSize: 13, color: m.done ? T.fg1 : T.fg3, fontWeight: m.done ? 500 : 400 }}>{m.label}</span>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

function AddGoalSheet({ onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [cat,   setCat]   = useState('Fitness');
  const [type,  setType]  = useState('long');

  const submit = () => {
    if (!title.trim()) return;
    onAdd({ title, category: cat, type, pct: 0, tasks: 10, tasksDone: 0, dueLabel: 'TBD' });
    onClose();
  };

  return (
    <Sheet title="New goal" onClose={onClose}>
      <div style={{ paddingBottom: 8 }}>
        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 7 }}>Goal</label>
        <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="What do you want to achieve?"
          style={{ width: '100%', background: T.s1, border: `1px solid ${title ? T.blue : 'rgba(255,255,255,0.10)'}`, borderRadius: 10, padding: '12px 14px', color: T.fg1, fontSize: 15, outline: 'none', fontFamily: "'DM Sans'", boxShadow: title ? `0 0 0 3px ${T.blue}22` : 'none', transition: 'all 150ms', marginBottom: 20 }} />

        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 8 }}>Category</label>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 20 }}>
          {['Fitness', 'Learning', 'Mindset', 'Routine', 'Work', 'Health'].map(c => (
            <Chip key={c} label={c} active={cat === c} onClick={() => setCat(c)} />
          ))}
        </div>

        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 8 }}>Type</label>
        <div style={{ display: 'flex', gap: 7, marginBottom: 24 }}>
          <Chip label="Long-term"  active={type === 'long'}  onClick={() => setType('long')}  />
          <Chip label="Short-term" active={type === 'short'} onClick={() => setType('short')} />
        </div>

        <Btn variant="primary" size="lg" full onClick={submit} disabled={!title.trim()}>Create goal</Btn>
      </div>
    </Sheet>
  );
}

export default function GoalsScreen({ goals, setGoals }) {
  const [tab,   setTab]   = useState('all');
  const [modal, setModal] = useState(null);

  const filtered = tab === 'long'  ? goals.filter(g => g.type === 'long')
                 : tab === 'short' ? goals.filter(g => g.type === 'short')
                 : goals;

  const addGoal = g => setGoals(gs => [...gs, { ...g, id: Date.now() }]);

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingBottom: 90 }}>
        <div style={{ padding: '0 24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: T.fg1, lineHeight: 1.1 }}>Goals</div>
              <div style={{ fontSize: 12, color: T.fg3, marginTop: 3 }}>{goals.length} active goals</div>
            </div>
            <button onClick={() => setModal('add')} style={{ background: T.blue, border: 'none', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Plus size={20} color="#fff" />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
            {[
              { v: goals.length,                            l: 'Total',     c: T.blue },
              { v: goals.filter(g => g.pct >= 100).length, l: 'Complete',  c: T.teal },
              { v: goals.filter(g => g.type === 'long').length, l: 'Long-term', c: T.gold },
            ].map(({ v, l, c }) => (
              <div key={l} style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, padding: '12px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Syne'", fontSize: 24, fontWeight: 800, color: c, lineHeight: 1, marginBottom: 3 }}>{v}</div>
                <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.09em', color: T.fg4 }}>{l}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 7, marginBottom: 18 }}>
            {[['all', 'All'], ['long', 'Long-term'], ['short', 'Short-term']].map(([v, l]) => (
              <Chip key={v} label={l} active={tab === v} onClick={() => setTab(v)} />
            ))}
          </div>

          {filtered.map(g => <GoalCard key={g.id} goal={g} onClick={() => setModal(g)} />)}
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: '40px 0', color: T.fg4, fontSize: 13 }}>No goals here.</div>}
        </div>
      </div>

      {modal === 'add' && <AddGoalSheet onClose={() => setModal(null)} onAdd={addGoal} />}
      {modal && modal !== 'add' && <GoalDetailSheet goal={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
