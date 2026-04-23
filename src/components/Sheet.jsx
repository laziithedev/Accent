import { X } from 'lucide-react';
import { T } from '../tokens';

export default function Sheet({ title, onClose, children }) {
  return (
    <div
      style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'flex-end', zIndex: 50, backdropFilter: 'blur(6px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{ width: '100%', background: T.s2, borderRadius: '20px 20px 0 0', padding: '0 20px 36px', border: '1px solid rgba(255,255,255,0.08)', borderBottom: 'none', maxHeight: '85%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: T.s4, margin: '12px auto 0', flexShrink: 0 }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0 12px', flexShrink: 0 }}>
          <div style={{ fontFamily: "'Syne'", fontSize: 20, fontWeight: 700, color: T.fg1 }}>{title}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: T.fg3, display: 'flex', alignItems: 'center' }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      </div>
    </div>
  );
}
