import { Home, CheckSquare, Target, BarChart2, Award } from 'lucide-react';
import { T } from '../tokens';

const ITEMS = [
  { id: 'home',  label: 'Home',  Icon: Home        },
  { id: 'tasks', label: 'Tasks', Icon: CheckSquare  },
  { id: 'goals', label: 'Goals', Icon: Target       },
  { id: 'stats', label: 'Stats', Icon: BarChart2    },
  { id: 'rank',  label: 'Rank',  Icon: Award        },
];

export default function NavBar({ screen, setScreen, accentColor = T.blue }) {
  return (
    <nav style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: T.s1, borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', padding: '8px 0 20px', zIndex: 20 }}>
      {ITEMS.map(({ id, label, Icon }) => {
        const active = screen === id;
        return (
          <button key={id} onClick={() => setScreen(id)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', color: active ? accentColor : T.fg4, transition: 'color 150ms', padding: '2px 0' }}>
            <Icon size={20} strokeWidth={active ? 2 : 1.5} />
            <span style={{ fontSize: 9, fontWeight: active ? 600 : 400, fontFamily: "'DM Sans'", letterSpacing: '0.02em' }}>{label}</span>
            {active && <div style={{ width: 16, height: 2, borderRadius: 1, background: accentColor }} />}
          </button>
        );
      })}
    </nav>
  );
}
