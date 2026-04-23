import * as icons from 'lucide-react';

const toPascal = name =>
  name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');

export default function LucideIcon({ name, size = 16, color, style }) {
  const Component = icons[toPascal(name)];
  if (!Component) return null;
  return <Component size={size} color={color} style={style} />;
}
