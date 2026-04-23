import { Signal, Wifi, Battery } from 'lucide-react';
import { T } from '../tokens';

export default function StatusBar({ light = false }) {
  const c = light ? T.bg : T.fg1;
  return (
    <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', flexShrink: 0 }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: c, fontFamily: "'DM Sans'" }}>9:41</span>
      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <Signal  size={13} color={c} />
        <Wifi    size={13} color={c} />
        <Battery size={15} color={c} />
      </div>
    </div>
  );
}
