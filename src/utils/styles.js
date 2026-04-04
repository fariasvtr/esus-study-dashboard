export function accentClasses(accent) {
  const map = {
    emerald: {
      pill: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
      dot: 'bg-emerald-400 shadow-emerald-500/40',
      card: 'hover:border-emerald-500/30',
    },
    blue: {
      pill: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      dot: 'bg-blue-400 shadow-blue-500/40',
      card: 'hover:border-blue-500/30',
    },
    violet: {
      pill: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      dot: 'bg-violet-400 shadow-violet-500/40',
      card: 'hover:border-violet-500/30',
    },
    amber: {
      pill: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      dot: 'bg-amber-400 shadow-amber-500/40',
      card: 'hover:border-amber-500/30',
    },
  };

  return map[accent] ?? map.blue;
}
