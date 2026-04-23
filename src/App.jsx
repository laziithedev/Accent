import { useState, useEffect } from 'react';
import { Home, CheckSquare, Target, BarChart2, Award, Plus, RotateCcw } from 'lucide-react';
import { T } from './tokens';
import NavBar from './components/NavBar';
import Onboarding from './screens/Onboarding';
import HomeScreen from './screens/HomeScreen';
import TasksScreen, { AddTaskSheet } from './screens/TasksScreen';
import GoalsScreen, { initialGoals } from './screens/GoalsScreen';
import StatsScreen from './screens/StatsScreen';
import RankScreen, { RankUpOverlay } from './screens/RankScreen';

const INIT_TASKS = [
  { id: 1, title: 'Morning run — 5km',    category: 'Fitness',  streak: true,  done: false, overdue: false, priority: 'high'   },
  { id: 2, title: 'Read for 30 minutes',  category: 'Learning', streak: true,  done: false, overdue: false, priority: 'medium' },
  { id: 3, title: 'Cold shower',          category: 'Routine',  streak: false, done: true,  overdue: false, priority: 'low'    },
  { id: 4, title: 'Journaling session',   category: 'Mindset',  streak: false, done: false, overdue: true,  priority: 'medium' },
  { id: 5, title: 'Meditate 10 minutes',  category: 'Mindset',  streak: false, done: false, overdue: false, priority: 'low'    },
  { id: 6, title: 'Evening walk',         category: 'Fitness',  streak: false, done: false, overdue: false, priority: 'low'    },
  { id: 7, title: 'Review study notes',   category: 'Learning', streak: false, done: true,  overdue: false, priority: 'high'   },
];

const NAV_ITEMS = [
  { id: 'home',  label: 'Home',  Icon: Home         },
  { id: 'tasks', label: 'Tasks', Icon: CheckSquare   },
  { id: 'goals', label: 'Goals', Icon: Target        },
  { id: 'stats', label: 'Stats', Icon: BarChart2     },
  { id: 'rank',  label: 'Rank',  Icon: Award         },
];

export default function App() {
  const [screen,    setScreen]    = useState(() => localStorage.getItem('ascend-screen') || 'home');
  const [tasks,     setTasks]     = useState(INIT_TASKS);
  const [goals,     setGoals]     = useState(initialGoals);
  const [modal,     setModal]     = useState(null);
  const [onboarded, setOnboarded] = useState(() => !!localStorage.getItem('ascend-onboarded'));
  const [userName,  setUserName]  = useState(() => localStorage.getItem('ascend-name') || 'Jordan');

  const navigate = s => {
    if (s === screen) return;
    setScreen(s);
    localStorage.setItem('ascend-screen', s);
  };

  const completeOnboarding = name => {
    setUserName(name);
    setOnboarded(true);
    navigate('home');
  };

  if (!onboarded) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
        <div className="phone">
          <Onboarding onComplete={completeOnboarding} />
        </div>
      </div>
    );
  }

  const screenMap = {
    home:  <HomeScreen  userName={userName} tasks={tasks} setScreen={navigate} onAddTask={() => setModal('addTask')} />,
    tasks: <TasksScreen tasks={tasks} setTasks={setTasks} onAddTask={() => setModal('addTask')} />,
    goals: <GoalsScreen goals={goals} setGoals={setGoals} />,
    stats: <StatsScreen tasks={tasks} />,
    rank:  <RankScreen  onRankUp={() => setModal('rankUp')} />,
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, width: '100%', minHeight: '100%' }}>

      {/* Phone frame */}
      <div className="phone">
        <div className="screen-enter" key={screen} style={{ position: 'absolute', inset: 0 }}>
          {screenMap[screen] || screenMap.home}
        </div>

        <NavBar screen={screen} setScreen={navigate} />

        {modal === 'addTask' && (
          <AddTaskSheet
            onClose={() => setModal(null)}
            onAdd={t => setTasks(ts => [...ts, { ...t, id: Date.now(), done: false, overdue: false }])}
          />
        )}
        {modal === 'rankUp' && <RankUpOverlay onClose={() => setModal(null)} />}
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <div style={{ fontFamily: "'Syne'", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4, letterSpacing: '-0.02em' }}>Ascend</div>
        <div style={{ fontSize: 12, color: '#3A3A60', lineHeight: 1.7, marginBottom: 20 }}>Interactive prototype.<br />Tap nav items or buttons.</div>

        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#3A3A60', marginBottom: 8 }}>Screens</div>
        {NAV_ITEMS.map(s => (
          <button key={s.id} onClick={() => navigate(s.id)}
            style={{ background: screen === s.id ? '#4F6EF726' : 'transparent', border: `1px solid ${screen === s.id ? '#4F6EF7' : 'rgba(255,255,255,0.05)'}`, borderRadius: 8, padding: '8px 12px', color: screen === s.id ? '#4F6EF7' : '#3A3A60', fontSize: 12, fontWeight: 500, cursor: 'pointer', textAlign: 'left', textTransform: 'capitalize', transition: 'all 150ms', display: 'flex', alignItems: 'center', gap: 8 }}>
            <s.Icon size={13} />{s.label}
          </button>
        ))}

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', margin: '14px 0' }} />
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#3A3A60', marginBottom: 8 }}>Try it</div>

        <button onClick={() => setModal('addTask')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 12px', color: '#3A3A60', fontSize: 12, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Plus size={13} /> Add task
        </button>
        <button onClick={() => setModal('rankUp')} style={{ background: 'transparent', border: '1px solid rgba(245,200,66,0.2)', borderRadius: 8, padding: '8px 12px', color: '#F5C842', fontSize: 12, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <Award size={13} /> Rank-up moment
        </button>
        <button onClick={() => { localStorage.clear(); setOnboarded(false); }}
          style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8, padding: '8px 12px', color: '#3A3A60', fontSize: 12, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <RotateCcw size={13} /> Replay onboarding
        </button>
      </div>

    </div>
  );
}
