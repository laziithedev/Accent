import { useState } from 'react';
import { T } from '../tokens';

const sizes = {
  sm: { fontSize: 11, padding: '6px 12px',  borderRadius: 7  },
  md: { fontSize: 13, padding: '9px 18px',  borderRadius: 8  },
  lg: { fontSize: 15, padding: '13px 24px', borderRadius: 10 },
};

const variants = {
  primary:   { background: T.blue,        color: '#fff',  border: 'none' },
  secondary: { background: T.s2,          color: T.fg1,   border: '1px solid rgba(255,255,255,0.10)' },
  ghost:     { background: 'transparent', color: T.blue,  border: `1px solid ${T.blue}` },
  teal:      { background: T.teal,        color: T.bg,    border: 'none' },
  gold:      { background: T.gold,        color: T.bg,    border: 'none' },
  danger:    { background: 'transparent', color: T.error, border: `1px solid ${T.error}` },
  subtle:    { background: T.blue + '1A', color: T.blue,  border: 'none' },
};

export default function Btn({ variant = 'primary', size = 'md', children, onClick, full, style: s, disabled }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        fontFamily: "'DM Sans'", fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 150ms',
        width: full ? '100%' : undefined,
        opacity: disabled ? 0.45 : 1,
        transform: pressed ? 'scale(0.97)' : 'scale(1)',
        ...sizes[size], ...variants[variant], ...s,
      }}
    >
      {children}
    </button>
  );
}
