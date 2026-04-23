import { T } from '../tokens';

export default function Chip({ label, active, color = T.blue, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '5px 14px', borderRadius: 100, fontSize: 12, fontWeight: 500,
        fontFamily: "'DM Sans'",
        background: active ? color + '22' : T.s2,
        color: active ? color : T.fg3,
        border: active ? `1px solid ${color}55` : '1px solid transparent',
        cursor: 'pointer', transition: 'all 150ms', whiteSpace: 'nowrap',
      }}
    >
      {label}
    </button>
  );
}
