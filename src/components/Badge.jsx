import { T } from '../tokens';

export default function Badge({ color = T.blue, bg, children, style: s }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: 100, background: bg || color + '22', color, fontFamily: "'DM Sans'", ...s }}>
      {children}
    </span>
  );
}
