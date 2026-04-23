import { T } from '../tokens';

export default function Toggle({ value, onChange }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: 44, height: 26, borderRadius: 13,
        background: value ? T.teal : T.s3,
        border: `1px solid ${value ? T.teal : 'rgba(255,255,255,0.08)'}`,
        position: 'relative', cursor: 'pointer',
        transition: 'background 200ms, border 200ms',
        flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3, left: value ? 21 : 3,
        width: 18, height: 18, borderRadius: '50%', background: '#fff',
        transition: 'left 200ms', boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}
