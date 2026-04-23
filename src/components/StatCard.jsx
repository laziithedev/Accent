import { TrendingUp, TrendingDown } from 'lucide-react';
import { T } from '../tokens';
import LucideIcon from './LucideIcon';

export default function StatCard({ value, label, delta, deltaUp, color = T.blue, icon }) {
  return (
    <div style={{ background: T.s1, border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '14px 16px', position: 'relative', overflow: 'hidden' }}>
      {icon && (
        <div style={{ position: 'absolute', top: 12, right: 12, opacity: 0.15 }}>
          <LucideIcon name={icon} size={28} color={color} />
        </div>
      )}
      <div style={{ fontFamily: "'Syne'", fontSize: 28, fontWeight: 800, lineHeight: 1, color, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: T.fg3 }}>{label}</div>
      {delta && (
        <div style={{ fontSize: 10, fontWeight: 600, color: deltaUp ? T.teal : T.error, marginTop: 5, display: 'flex', alignItems: 'center', gap: 3 }}>
          {deltaUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {delta}
        </div>
      )}
    </div>
  );
}
