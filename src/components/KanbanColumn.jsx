export default function KanbanColumn({
  columnId,
  title,
  items,
  tone,
  dragOver,
  onDragOver,
  onDragLeave,
  onDrop,
  onItemDragStart,
  onItemDragEnd,
  onItemDragOver,
  onItemDrop,
  dropTargetId,
}) {
  const toneMap = {
    slate: 'border-zinc-800 bg-zinc-900',
    blue: 'border-blue-500/20 bg-blue-500/5',
    emerald: 'border-emerald-500/20 bg-emerald-500/5',
  };

  return (
    <div
      className={`rounded-3xl border p-4 transition ${toneMap[tone] ?? toneMap.slate} ${dragOver ? 'ring-2 ring-blue-500/40' : ''}`}
      onDragOver={(event) => {
        event.preventDefault();
        onDragOver?.(columnId);
      }}
      onDragLeave={() => onDragLeave?.(columnId)}
      onDrop={(event) => {
        event.preventDefault();
        onDrop?.(columnId);
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="text-sm font-bold text-white">{title}</h4>
        <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">{items.length}</span>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-700 p-4 text-sm text-zinc-500">Nenhum item nesta coluna.</div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={() => onItemDragStart?.(item.id)}
              onDragEnd={() => onItemDragEnd?.()}
              onDragOver={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onItemDragOver?.(columnId, item.id);
              }}
              onDrop={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onItemDrop?.(columnId, item.id);
              }}
              className={`cursor-grab rounded-2xl border bg-zinc-950 p-4 active:cursor-grabbing ${
                dropTargetId === item.id ? 'border-blue-500/60 ring-1 ring-blue-500/40' : 'border-zinc-800'
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-300">{item.phaseTitle}</span>
                <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-300">{item.hours}h</span>
              </div>
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-xs leading-5 text-zinc-400">{item.why}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
