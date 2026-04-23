import { T } from '../tokens';

export default function ProgressBar({ value, color = T.blue, height = 6, glow = false, animated = true }) {
  return (
    <div style={{ background: T.s3, borderRadius: 100, height, overflow: 'hidden' }}>
      <div style={{
        height: '100%',
        width: `${Math.min(100, Math.max(0, value))}%`,
        borderRadius: 100,
        background: color,
        boxShadow: glow ? `0 0 10px ${color}88` : 'none',
        transition: animated ? 'width 700ms cubic-bezier(0.4,0,0.2,1)' : 'none',
      }} />
    </div>
  );
}
