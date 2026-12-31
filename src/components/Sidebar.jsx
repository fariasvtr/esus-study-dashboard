import { icons } from '../icons';

const { Sparkles, FileDown, FileUp, PanelLeftClose, X } = icons;

export default function Sidebar({
  tabs,
  activeTab,
  onChangeTab,
  progress,
  completedCount,
  totalCourses,
  completedHours,
  totalHours,
  onExportJson,
  onExportCsv,
  onImportClick,
  onClear,
  importMessage,
  importMessageType,
  desktopVisible,
  mobileOpen,
  onHideDesktop,
  onCloseMobile,
}) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-80 border-r border-zinc-800 bg-zinc-900/95 p-6 backdrop-blur transition-transform duration-300 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      } ${desktopVisible ? 'md:sticky md:top-0 md:h-screen md:translate-x-0 md:overflow-y-auto md:z-20' : 'md:hidden'}`}
    >
      <div className="mb-8 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600 p-3 shadow-lg shadow-blue-500/20">
            <Sparkles className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Consultor e-SUS APS</h1>
            <p className="text-sm text-zinc-400">Roadmap de estudo + trilha gerencial</p>
          </div>
        </div>
        <div>
          <button
            onClick={onHideDesktop}
            className="hidden rounded-2xl border border-zinc-700 bg-zinc-950 p-2 text-zinc-300 transition hover:border-blue-500 hover:text-blue-300 md:inline-flex"
            title="Ocultar painel lateral"
            aria-label="Ocultar painel lateral"
          >
            <PanelLeftClose size={16} />
          </button>
          <button
            onClick={onCloseMobile}
            className="inline-flex rounded-2xl border border-zinc-700 bg-zinc-950 p-2 text-zinc-300 transition hover:border-blue-500 hover:text-blue-300 md:hidden"
            title="Fechar menu"
            aria-label="Fechar menu"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="mb-6 rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Cursos do Plano APS</p>
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-extrabold text-white">{progress}%</p>
            <p className="text-sm text-zinc-400">
              {completedCount}/{totalCourses} cursos marcados
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-blue-300">{completedHours}h concluidas</p>
            <p className="text-xs text-zinc-500">de {totalHours}h mapeadas</p>
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <nav className="space-y-2">
        {tabs.map((tab) => {
          const Icon = icons[tab.icon];
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                onChangeTab(tab.id);
                onCloseMobile();
              }}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">Exportacao</p>
        <div className="space-y-3">
          <button
            onClick={onExportJson}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-700 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-blue-500 hover:text-blue-300"
          >
            <FileDown size={16} /> Exportar JSON
          </button>
          <button
            onClick={onImportClick}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-700 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-blue-500 hover:text-blue-300"
          >
            <FileUp size={16} /> Importar JSON
          </button>
          <button
            onClick={onExportCsv}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-700 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-blue-500 hover:text-blue-300"
          >
            <FileDown size={16} /> Exportar CSV
          </button>
          <button
            onClick={onClear}
            className="w-full rounded-2xl border border-zinc-700 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
          >
            Limpar progresso salvo
          </button>
        </div>
        {importMessage && (
          <p className={`mt-3 text-xs ${importMessageType === 'error' ? 'text-red-300' : 'text-emerald-300'}`}>{importMessage}</p>
        )}
      </div>
    </aside>
  );
}
