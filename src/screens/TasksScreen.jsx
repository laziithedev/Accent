import { useState } from 'react';
import { Plus, Zap } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import ProgressBar from '../components/ProgressBar';
import Chip from '../components/Chip';
import Sheet from '../components/Sheet';
import Toggle from '../components/Toggle';
import Btn from '../components/Btn';

function AddTaskSheet({ onClose, onAdd }) {
  const [title,  setTitle]  = useState('');
  const [cat,    setCat]    = useState('Fitness');
  const [priority, setPri]  = useState('medium');
  const [streak, setStreak] = useState(false);
  const [due,    setDue]    = useState('today');

  const submit = () => {
    if (!title.trim()) return;
    onAdd({ title, category: cat, priority, streak, dueLabel: due });
    onClose();
  };

  return (
    <Sheet title="New task" onClose={onClose}>
      <div style={{ paddingBottom: 8 }}>
        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 7 }}>Task name</label>
        <input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="What will you do?"
          style={{ width: '100%', background: T.s1, border: `1px solid ${title ? T.blue : 'rgba(255,255,255,0.10)'}`, borderRadius: 10, padding: '12px 14px', color: T.fg1, fontSize: 15, outline: 'none', fontFamily: "'DM Sans'", boxShadow: title ? `0 0 0 3px ${T.blue}22` : 'none', transition: 'all 150ms', marginBottom: 20 }} />

        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 8 }}>Category</label>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 20 }}>
          {['Fitness', 'Learning', 'Mindset', 'Routine', 'Work', 'Health'].map(c => (
            <Chip key={c} label={c} active={cat === c} onClick={() => setCat(c)} />
          ))}
        </div>

        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 8 }}>Priority</label>
        <div style={{ display: 'flex', gap: 7, marginBottom: 20 }}>
          {[['low', 'Low', T.fg3], ['medium', 'Medium', T.blue], ['high', 'High', T.error]].map(([v, l, c]) => (
            <Chip key={v} label={l} active={priority === v} color={c} onClick={() => setPri(v)} />
          ))}
        </div>

        <label style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3, display: 'block', marginBottom: 8 }}>Due</label>
        <div style={{ display: 'flex', gap: 7, marginBottom: 20 }}>
          {['today', 'tomorrow', 'this week'].map(d => (
            <Chip key={d} label={d} active={due === d} onClick={() => setDue(d)} />
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: T.fg1 }}>Track as streak</div>
            <div style={{ fontSize: 11, color: T.fg3 }}>Must complete daily to maintain</div>
          </div>
          <Toggle value={streak} onChange={setStreak} />
        </div>

        <Btn variant="primary" size="lg" full onClick={submit} disabled={!title.trim()}>Add task</Btn>
      </div>
    </Sheet>
  );
}

function TaskItem({ task, onToggle }) {
  const [pressed, setPressed] = useState(false);
  const border = task.overdue ? 'rgba(247,111,111,0.2)' : task.streak ? 'rgba(45,218,181,0.18)' : 'rgba(255,255,255,0.05)';
  return (
    <div onClick={() => onToggle(task.id)}
      onMouseDown={() => setPressed(true)} onMouseUp={() => setPressed(false)} onMouseLeave={() => setPressed(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: T.s1, border: `1px solid ${border}`, borderRadius: 11, marginBottom: 8, cursor: 'pointer', transform: pressed ? 'scale(0.98)' : 'scale(1)', opacity: task.done ? 0.55 : 1, transition: 'all 150ms' }}>
      <div style={{ width: 20, height: 20, borderRadius: 6, border: `1.5px solid ${task.done ? T.blue : task.streak ? T.teal : 'rgba(255,255,255,0.2)'}`, background: task.done ? T.blue : 'transparent', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 150ms' }}>
        {task.done && <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="2,6 5,9 10,3" /></svg>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: task.done ? T.fg3 : task.overdue ? T.error : T.fg1, textDecoration: task.done ? 'line-through' : 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.title}</div>
        <div style={{ fontSize: 11, color: task.overdue ? T.error + '88' : T.fg4, marginTop: 2 }}>
          {task.done ? 'Completed' : task.overdue ? 'Overdue · 2 days' : task.streak ? `Streak: 14 days · ${task.category}` : `Due today · ${task.category}`}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        {task.streak && !task.done && <Zap size={13} color={T.teal} />}
        {task.priority === 'high'   && !task.done && <div style={{ width: 6, height: 6, borderRadius: '50%', background: T.error }} />}
        {task.priority === 'medium' && !task.done && <div style={{ width: 6, height: 6, borderRadius: '50%', background: T.blue  }} />}
      </div>
    </div>
  );
}

export { AddTaskSheet };

export default function TasksScreen({ tasks, setTasks, onAddTask }) {
  const [filter, setFilter] = useState('all');
  const done = tasks.filter(t => t.done).length;
  const pct  = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const filtered = filter === 'done'    ? tasks.filter(t => t.done)
                 : filter === 'pending' ? tasks.filter(t => !t.done)
                 : filter === 'streak'  ? tasks.filter(t => t.streak)
                 : tasks;

  const toggle = id => setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingBottom: 90 }}>
        <div style={{ padding: '0 24px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: T.fg1, lineHeight: 1.1 }}>Tasks</div>
              <div style={{ fontSize: 12, color: T.fg3, marginTop: 3 }}>{done} of {tasks.length} complete today</div>
            </div>
            <button onClick={onAddTask} style={{ background: T.blue, border: 'none', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Plus size={20} color="#fff" />
            </button>
          </div>

          <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: '14px 16px', marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: T.fg2 }}>Daily progress</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: pct === 100 ? T.teal : T.fg1 }}>{pct}%</span>
            </div>
            <ProgressBar value={pct} color={pct === 100 ? T.teal : T.blue} glow={pct === 100} height={7} />
            {pct === 100 && <div style={{ fontSize: 11, color: T.teal, marginTop: 6, fontWeight: 500 }}>All tasks complete — streak maintained</div>}
          </div>

          <div style={{ display: 'flex', gap: 7, marginBottom: 18, overflowX: 'auto', paddingBottom: 2 }}>
            {[['all', 'All'], ['pending', 'Pending'], ['done', 'Done'], ['streak', 'Streak']].map(([v, l]) => (
              <Chip key={v} label={l} active={filter === v} onClick={() => setFilter(v)} />
            ))}
          </div>

          {filtered.length === 0
            ? <div style={{ textAlign: 'center', padding: '40px 0', color: T.fg4, fontSize: 13 }}>No tasks here.</div>
            : filtered.map(t => <TaskItem key={t.id} task={t} onToggle={toggle} />)
          }
        </div>
      </div>
    </div>
  );
}
