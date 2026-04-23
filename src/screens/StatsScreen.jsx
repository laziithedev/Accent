import { useState } from 'react';
import { Zap } from 'lucide-react';
import { T } from '../tokens';
import StatusBar from '../components/StatusBar';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import Badge from '../components/Badge';

export default function StatsScreen({ tasks }) {
  const done           = tasks.filter(t => t.done).length;
  const completionPct  = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const weekDays       = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekBars       = [75, 100, 60, 90, 45, 80, completionPct];
  const peakDay        = weekBars.indexOf(Math.max(...weekBars));
  const [activeBar, setActiveBar] = useState(null);

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingBottom: 90 }}>
        <div style={{ padding: '0 24px 24px' }}>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: "'Syne'", fontSize: 26, fontWeight: 800, color: T.fg1, lineHeight: 1.1 }}>Analytics</div>
            <div style={{ fontSize: 12, color: T.fg3, marginTop: 3 }}>Week of Apr 14 – 20</div>
          </div>

          {/* Key stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
            <StatCard value={`${completionPct}%`} label="Today"      delta="+4% vs yesterday" deltaUp icon="check-square" color={completionPct >= 70 ? T.teal : T.blue} />
            <StatCard value="14"                  label="Day streak"  delta="Personal best"    deltaUp icon="zap"          color={T.teal} />
            <StatCard value="87%"                 label="This week"   delta="-3% vs last wk"           icon="bar-chart-2"  color={T.blue} />
            <StatCard value="2,847"               label="All time"    delta="+12% this month"  deltaUp icon="layers"       color={T.fg2}  />
          </div>

          {/* Weekly chart */}
          <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '18px 16px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2 }}>Completion — this week</div>
              <Badge color={T.teal}>↑ 87% avg</Badge>
            </div>
            <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height: 90, marginBottom: 8 }}>
              {weekBars.map((h, i) => {
                const isActive   = activeBar === i;
                const isPeak     = i === peakDay;
                const barColor   = isPeak ? T.teal : T.blue;
                const barOpacity = (activeBar !== null && !isActive) ? 0.3 : 1;
                return (
                  <div key={i} onMouseEnter={() => setActiveBar(i)} onMouseLeave={() => setActiveBar(null)}
                    style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                    {isActive
                      ? <div style={{ fontSize: 9, fontWeight: 700, color: barColor }}>{h}%</div>
                      : <div style={{ height: 13 }} />
                    }
                    <div style={{
                      width: '100%', borderRadius: '4px 4px 0 0',
                      background: `${barColor}${Math.round(barOpacity * 255).toString(16).padStart(2, '0')}`,
                      transition: 'all 200ms',
                      height: `${(h / 100) * 72}px`,
                      boxShadow: isPeak ? `0 0 8px ${T.teal}66` : 'none',
                      minHeight: 4,
                    }} />
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              {weekDays.map((d, i) => (
                <div key={d} style={{ flex: 1, textAlign: 'center', fontSize: 9, color: i === peakDay ? T.teal : T.fg4, fontWeight: i === peakDay ? 700 : 400 }}>{d}</div>
              ))}
            </div>
          </div>

          {/* Rank progress */}
          <div style={{ background: T.s1, border: '1px solid rgba(245,200,66,0.2)', borderRadius: 14, padding: '16px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2 }}>Rank progress</div>
              <Badge color={T.gold}>Gold Tier</Badge>
            </div>
            <ProgressBar value={88} color={T.gold} height={8} glow />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 11, color: T.fg3 }}>88% to Obsidian</span>
              <span style={{ fontSize: 11, color: T.gold, fontWeight: 600 }}>12% remaining</span>
            </div>
          </div>

          {/* Category breakdown */}
          <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14, padding: '16px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.fg2, marginBottom: 14 }}>By category</div>
            {[['Fitness', 92, T.teal], ['Learning', 78, T.blue], ['Mindset', 55, '#A87EF7'], ['Work', 40, T.blue + '88'], ['Health', 65, T.teal + '88']].map(([cat, val, col]) => (
              <div key={cat} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 13, color: T.fg2 }}>{cat}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: T.fg1 }}>{val}%</span>
                </div>
                <ProgressBar value={val} color={col} height={5} />
              </div>
            ))}
          </div>

          {/* Insight card */}
          <div style={{ background: T.s2, border: `1px solid ${T.blue}22`, borderRadius: 14, padding: '16px', display: 'flex', gap: 12 }}>
            <div style={{ background: T.blue + '1A', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
              <Zap size={16} color={T.blue} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.fg1, marginBottom: 4 }}>Tuesday is your strongest day</div>
              <div style={{ fontSize: 12, color: T.fg3, lineHeight: 1.5 }}>You complete 100% of tasks on Tuesdays. Schedule your hardest work then.</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
