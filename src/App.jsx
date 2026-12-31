import React, { useEffect, useMemo, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import KanbanColumn from './components/KanbanColumn';
import SusPage from './components/sus/SusPage';
import { icons } from './icons';
import {
  STORAGE_KEY,
  comparisonBlocks,
  managerialRoutes,
  monthly24Plan,
  officialLinks,
  quickLabs,
  studyPlan,
  tabs,
  weekly12Plan,
} from './data/studyData';
import { exportProgressCsv, exportProgressJson } from './utils/exportProgress';
import { accentClasses } from './utils/styles';
import { sanitizarSus, susInicial } from './utils/susProgress';
import { buildBacklogKanbanStatus, buildInitialKanbanStatus, buildKanbanOrderByColumn, parseProgressJsonImport } from './utils/importProgress';

const VALID_KANBAN_COLUMNS = new Set(['backlog', 'inProgress', 'done']);

const {
  ArrowRightLeft,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Circle,
  ExternalLink,
  Filter,
  FolderKanban,
  Hospital,
  KanbanSquare,
  Library,
  ListTodo,
  PanelLeftOpen,
  Search,
  Target,
} = icons;

export default function App() {
  const importInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('sus');
  const [showOnlyPending, setShowOnlyPending] = useState(false);
  const [search, setSearch] = useState('');
  const [routeTab, setRouteTab] = useState('minas');
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [roadmapView, setRoadmapView] = useState('cards');
  const [scheduleView, setScheduleView] = useState('12');
  const [completedIds, setCompletedIds] = useState(() => new Set());
  const [kanbanStatusById, setKanbanStatusById] = useState(() => buildBacklogKanbanStatus(studyPlan));
  const [kanbanOrderByColumn, setKanbanOrderByColumn] = useState(() => buildKanbanOrderByColumn(studyPlan, buildBacklogKanbanStatus(studyPlan)));
  const [expandedPhases, setExpandedPhases] = useState(() => new Set(studyPlan.map((phase) => phase.id)));
  const [draggedCourseId, setDraggedCourseId] = useState(null);
  const [dragOverColumnId, setDragOverColumnId] = useState(null);
  const [dragOverItemId, setDragOverItemId] = useState(null);
  const [importMessage, setImportMessage] = useState('');
  const [importMessageType, setImportMessageType] = useState('success');
  const [checklistState, setChecklistState] = useState({});
  const [phaseNotes, setPhaseNotes] = useState({});
  const [sus, setSus] = useState(susInicial);
  const [isLoaded, setIsLoaded] = useState(false);

  const allCourses = useMemo(
    () =>
      studyPlan.flatMap((phase) =>
        phase.courses.map((course) => ({
          ...course,
          phaseId: phase.id,
          phaseTitle: phase.title,
        }))
      ),
    []
  );

  const checklistItemsByCourse = useMemo(
    () =>
      Object.fromEntries(
        allCourses.map((course) => [
          course.id,
          [
            `Concluir os topicos centrais de "${course.title}"`,
            'Registrar um resumo tecnico com os principais aprendizados',
            'Definir uma aplicacao pratica para consultoria municipal',
          ],
        ])
      ),
    [allCourses]
  );

  const phaseById = useMemo(() => {
    const map = {};
    studyPlan.forEach((phase) => {
      map[phase.id] = phase;
    });
    return map;
  }, []);

  const courseById = useMemo(() => Object.fromEntries(allCourses.map((course) => [course.id, course])), [allCourses]);

  useEffect(() => {
    setIsLoaded(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fallbackStatus = buildBacklogKanbanStatus(studyPlan);
        setKanbanStatusById(fallbackStatus);
        setKanbanOrderByColumn(buildKanbanOrderByColumn(studyPlan, fallbackStatus));
        return;
      }

      const parsed = JSON.parse(raw);
      const loadedCompletedIds = new Set();

      if (Array.isArray(parsed.completedIds)) {
        parsed.completedIds.forEach((id) => {
          if (typeof id === 'string') loadedCompletedIds.add(id);
        });
      }

      const baseKanban = buildInitialKanbanStatus(studyPlan, loadedCompletedIds);
      const persistedKanban = parsed?.kanbanStatusById;
      const mergedKanban = { ...baseKanban };

      if (persistedKanban && typeof persistedKanban === 'object') {
        Object.entries(persistedKanban).forEach(([courseId, column]) => {
          if (!(courseId in mergedKanban)) return;
          if (!VALID_KANBAN_COLUMNS.has(column)) return;
          mergedKanban[courseId] = column;
          if (column === 'done') loadedCompletedIds.add(courseId);
        });
      }

      loadedCompletedIds.forEach((courseId) => {
        if (courseId in mergedKanban) mergedKanban[courseId] = 'done';
      });

      setCompletedIds(loadedCompletedIds);
      setKanbanStatusById(mergedKanban);

      const defaultKanbanOrder = buildKanbanOrderByColumn(studyPlan, mergedKanban);
      const parsedKanbanOrder = parsed?.kanbanOrderByColumn;
      if (parsedKanbanOrder && typeof parsedKanbanOrder === 'object') {
        const nextOrder = {
          backlog: [],
          inProgress: [],
          done: [],
        };
        const usedIds = new Set();

        ['backlog', 'inProgress', 'done'].forEach((column) => {
          const fallback = defaultKanbanOrder[column] ?? [];
          const allowed = new Set(fallback);
          const preferred = Array.isArray(parsedKanbanOrder[column]) ? parsedKanbanOrder[column] : [];

          preferred.forEach((courseId) => {
            if (typeof courseId !== 'string') return;
            if (!allowed.has(courseId)) return;
            if (usedIds.has(courseId)) return;
            nextOrder[column].push(courseId);
            usedIds.add(courseId);
          });

          fallback.forEach((courseId) => {
            if (usedIds.has(courseId)) return;
            nextOrder[column].push(courseId);
            usedIds.add(courseId);
          });
        });

        setKanbanOrderByColumn(nextOrder);
      } else {
        setKanbanOrderByColumn(defaultKanbanOrder);
      }

      if (Array.isArray(parsed.expandedPhases)) setExpandedPhases(new Set(parsed.expandedPhases));
      if (typeof parsed.activeTab === 'string') setActiveTab(parsed.activeTab);
      if (typeof parsed.routeTab === 'string') setRouteTab(parsed.routeTab);
      if (typeof parsed.sidebarVisible === 'boolean') setIsSidebarVisible(parsed.sidebarVisible);
      if (typeof parsed.roadmapView === 'string') setRoadmapView(parsed.roadmapView);
      if (typeof parsed.scheduleView === 'string') setScheduleView(parsed.scheduleView);
      if (parsed.checklistState && typeof parsed.checklistState === 'object') setChecklistState(parsed.checklistState);
      if (parsed.phaseNotes && typeof parsed.phaseNotes === 'object') setPhaseNotes(parsed.phaseNotes);
      setSus(sanitizarSus(parsed.sus));
    } catch {
      const fallbackStatus = buildBacklogKanbanStatus(studyPlan);
      setKanbanStatusById(fallbackStatus);
      setKanbanOrderByColumn(buildKanbanOrderByColumn(studyPlan, fallbackStatus));
    }
  }, []);

  useEffect(() => {
    // So grava depois de ler: senao o estado vazio inicial apaga o progresso salvo.
    if (!isLoaded) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedIds: Array.from(completedIds),
        kanbanStatusById,
        kanbanOrderByColumn,
        expandedPhases: Array.from(expandedPhases),
        activeTab,
        routeTab,
        sidebarVisible: isSidebarVisible,
        roadmapView,
        scheduleView,
        checklistState,
        phaseNotes,
        sus,
      })
    );
  }, [activeTab, checklistState, completedIds, expandedPhases, isLoaded, isSidebarVisible, kanbanOrderByColumn, kanbanStatusById, phaseNotes, roadmapView, routeTab, scheduleView, sus]);

  const totalCourses = allCourses.length;
  const totalHours = allCourses.reduce((sum, course) => sum + course.hours, 0);
  const completedCount = allCourses.filter((course) => completedIds.has(course.id)).length;
  const completedHours = allCourses.filter((course) => completedIds.has(course.id)).reduce((sum, course) => sum + course.hours, 0);
  const progress = totalCourses ? Math.round((completedCount / totalCourses) * 100) : 0;

  const getChecklistStats = (courseId) => {
    const checklistItems = checklistItemsByCourse[courseId] ?? [];
    const checkedState = checklistState[courseId] ?? {};
    const done = checklistItems.filter((_, index) => checkedState[`${courseId}::${index}`]).length;
    const total = checklistItems.length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    return { done, total, percent };
  };

  const filteredPlan = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return studyPlan
      .map((phase) => {
        const filteredCourses = phase.courses.filter((course) => {
          const matchesPending = showOnlyPending ? !completedIds.has(course.id) : true;
          const haystack = `${phase.title} ${course.title} ${course.why} ${course.type}`.toLowerCase();
          const matchesSearch = normalizedSearch ? haystack.includes(normalizedSearch) : true;
          return matchesPending && matchesSearch;
        });

        return { ...phase, courses: filteredCourses };
      })
      .filter((phase) => phase.courses.length > 0 || (!normalizedSearch && !showOnlyPending));
  }, [completedIds, search, showOnlyPending]);

  const kanbanItems = useMemo(() => {
    const grouped = {
      backlog: [],
      inProgress: [],
      done: [],
    };

    ['backlog', 'inProgress', 'done'].forEach((column) => {
      const orderedIds = kanbanOrderByColumn[column] ?? [];
      orderedIds.forEach((courseId) => {
        const course = courseById[courseId];
        if (!course) return;

        const status = kanbanStatusById[course.id] ?? 'backlog';
        const safeStatus = VALID_KANBAN_COLUMNS.has(status) ? status : 'backlog';
        if (safeStatus !== column) return;

        grouped[column].push(course);
      });
    });

    return grouped;
  }, [courseById, kanbanOrderByColumn, kanbanStatusById]);

  const exportRows = useMemo(
    () =>
      allCourses.map((course) => ({
        id: course.id,
        phase: course.phaseTitle,
        title: course.title,
        hours: course.hours,
        status: completedIds.has(course.id) ? 'Concluido' : 'Pendente',
        checklistPercent: getChecklistStats(course.id).percent,
        link: course.link,
      })),
    [allCourses, checklistState, completedIds]
  );

  const exportPayload = useMemo(
    () => ({
      version: 7,
      exportedAt: new Date().toISOString(),
      progressPercent: progress,
      completedCourses: completedCount,
      totalCourses,
      completedHours,
      totalHours,
      completedIds: Array.from(completedIds),
      kanbanStatusById,
      kanbanOrderByColumn,
      checklistState,
      phaseNotes,
      sus,
      data: exportRows,
    }),
    [checklistState, completedCount, completedHours, completedIds, exportRows, kanbanOrderByColumn, kanbanStatusById, phaseNotes, progress, sus, totalCourses, totalHours]
  );

  const toggleCourse = (id) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      const willComplete = !next.has(id);

      if (willComplete) next.add(id);
      else next.delete(id);

      setKanbanStatusById((prevStatus) => ({
        ...prevStatus,
        [id]: willComplete ? 'done' : 'backlog',
      }));

      setKanbanOrderByColumn((prevOrder) => {
        const nextOrder = {
          backlog: (prevOrder.backlog ?? []).filter((courseId) => courseId !== id),
          inProgress: (prevOrder.inProgress ?? []).filter((courseId) => courseId !== id),
          done: (prevOrder.done ?? []).filter((courseId) => courseId !== id),
        };
        if (willComplete) nextOrder.done.push(id);
        else nextOrder.backlog.push(id);
        return nextOrder;
      });

      return next;
    });
  };

  const toggleChecklistItem = (courseId, taskId) => {
    setChecklistState((prev) => {
      const courseState = prev[courseId] ?? {};
      return {
        ...prev,
        [courseId]: {
          ...courseState,
          [taskId]: !courseState[taskId],
        },
      };
    });
  };

  const updatePhaseNote = (phaseId, note) => {
    setPhaseNotes((prev) => ({
      ...prev,
      [phaseId]: note,
    }));
  };

  const toggleSusItem = (id) => {
    setSus((prev) => {
      const feitos = { ...prev.feitos };
      if (feitos[id]) delete feitos[id];
      else feitos[id] = true;
      return { ...prev, feitos };
    });
  };

  const togglePhase = (phaseId) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseId)) next.delete(phaseId);
      else next.add(phaseId);
      return next;
    });
  };

  const clearProgress = () => {
    const fallbackStatus = buildBacklogKanbanStatus(studyPlan);
    setCompletedIds(new Set());
    setKanbanStatusById(fallbackStatus);
    setKanbanOrderByColumn(buildKanbanOrderByColumn(studyPlan, fallbackStatus));
    setChecklistState({});
    setPhaseNotes({});
    setSus(susInicial());
    setImportMessage('Progresso limpo com sucesso.');
    setImportMessageType('success');
  };

  const moveCourseToColumn = (courseId, columnId, insertBeforeCourseId = null) => {
    if (!courseId || !VALID_KANBAN_COLUMNS.has(columnId)) return;

    setKanbanStatusById((prev) => ({
      ...prev,
      [courseId]: columnId,
    }));

    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (columnId === 'done') next.add(courseId);
      else next.delete(courseId);
      return next;
    });

    setKanbanOrderByColumn((prevOrder) => {
      const nextOrder = {
        backlog: (prevOrder.backlog ?? []).filter((id) => id !== courseId),
        inProgress: (prevOrder.inProgress ?? []).filter((id) => id !== courseId),
        done: (prevOrder.done ?? []).filter((id) => id !== courseId),
      };

      const destination = [...(nextOrder[columnId] ?? [])];
      if (insertBeforeCourseId && destination.includes(insertBeforeCourseId)) {
        const targetIndex = destination.indexOf(insertBeforeCourseId);
        destination.splice(targetIndex, 0, courseId);
      } else {
        destination.push(courseId);
      }
      nextOrder[columnId] = destination;

      return nextOrder;
    });
  };

  const handleKanbanDrop = (columnId) => {
    if (!draggedCourseId) return;
    moveCourseToColumn(draggedCourseId, columnId);
    setDraggedCourseId(null);
    setDragOverColumnId(null);
    setDragOverItemId(null);
  };

  const handleKanbanDragStart = (courseId) => {
    setDraggedCourseId(courseId);
    setDragOverItemId(null);
  };

  const handleKanbanItemDrop = (columnId, targetCourseId) => {
    if (!draggedCourseId || !targetCourseId || draggedCourseId === targetCourseId) return;
    moveCourseToColumn(draggedCourseId, columnId, targetCourseId);
    setDraggedCourseId(null);
    setDragOverColumnId(null);
    setDragOverItemId(null);
  };

  const triggerImport = () => {
    importInputRef.current?.click();
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const rawText = await file.text();
      const imported = parseProgressJsonImport(rawText, allCourses, studyPlan);

      setCompletedIds(imported.completedIds);
      setKanbanStatusById(imported.kanbanStatusById);
      setKanbanOrderByColumn(imported.kanbanOrderByColumn ?? buildKanbanOrderByColumn(studyPlan, imported.kanbanStatusById));
      setChecklistState(imported.checklistState ?? {});
      setPhaseNotes(imported.phaseNotes ?? {});
      if (imported.sus) setSus(imported.sus);
      setImportMessage(`Importacao concluida: ${imported.importedCourseCount} cursos marcados como concluidos.`);
      setImportMessageType('success');
    } catch (error) {
      setImportMessage(error instanceof Error ? error.message : 'Falha ao importar arquivo.');
      setImportMessageType('error');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <input ref={importInputRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
      {isMobileSidebarOpen && <button onClick={() => setIsMobileSidebarOpen(false)} className="fixed inset-0 z-30 bg-black/60 md:hidden" aria-label="Fechar menu lateral" />}
      <button
        onClick={() => setIsMobileSidebarOpen(true)}
        className="fixed left-4 top-4 z-50 inline-flex rounded-2xl border border-zinc-700 bg-zinc-900/90 p-2 text-zinc-200 shadow-lg transition hover:border-blue-500 hover:text-blue-300 md:hidden"
        aria-label="Abrir menu lateral"
      >
        <PanelLeftOpen size={16} />
      </button>
      {!isSidebarVisible && (
        <button
          onClick={() => setIsSidebarVisible(true)}
          className="fixed left-4 top-4 z-40 hidden rounded-2xl border border-zinc-700 bg-zinc-900/90 p-2 text-zinc-200 shadow-lg transition hover:border-blue-500 hover:text-blue-300 md:inline-flex"
          aria-label="Mostrar painel lateral"
        >
          <PanelLeftOpen size={16} />
        </button>
      )}

      <div className="mx-auto flex min-h-screen max-w-[1800px] flex-col md:flex-row">
        <Sidebar
          tabs={tabs}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          progress={progress}
          completedCount={completedCount}
          totalCourses={totalCourses}
          completedHours={completedHours}
          totalHours={totalHours}
          onExportJson={() => exportProgressJson(exportPayload)}
          onExportCsv={() => exportProgressCsv(exportRows)}
          onImportClick={triggerImport}
          onClear={clearProgress}
          importMessage={importMessage}
          importMessageType={importMessageType}
          desktopVisible={isSidebarVisible}
          mobileOpen={isMobileSidebarOpen}
          onHideDesktop={() => setIsSidebarVisible(false)}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 p-6 pt-16 md:p-10">
          {activeTab === 'sus' && (
            <SusPage
              sus={sus}
              onToggle={toggleSusItem}
              onNota={(id, nota) => setSus((prev) => ({ ...prev, notas: { ...prev.notas, [id]: nota } }))}
              onInicio={(inicio) => setSus((prev) => ({ ...prev, inicio }))}
            />
          )}

          {activeTab === 'roadmap' && (
            <div className="mx-auto max-w-7xl">
              <header className="mb-8">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-300">
                  <BookOpen size={16} />
                  Plano de estudo APS, consultoria e evolucao gerencial
                </div>
                <h2 className="text-3xl font-extrabold text-white md:text-4xl">Roteiro principal</h2>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400 md:text-base">
                  Comece por SUS/APS e gestao publica, entre no e-SUS APS pela trilha de gestao e TDIC, avance para a visao assistencial e territorial e, so depois, feche cobertura completa e rotas gerenciais.
                </p>
              </header>

              <section className="mb-8 rounded-[28px] border border-zinc-800 bg-zinc-900 p-6 md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl bg-zinc-950 p-3 text-blue-300">
                    <CalendarDays size={18} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Cronograma guiado</h3>
                    <p className="text-sm text-zinc-400">Escolha entre versao intensiva de 12 semanas ou visao mais ampla de 24 meses.</p>
                  </div>
                </div>
                <div className="mb-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => setScheduleView('12')}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      scheduleView === '12' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    12 semanas
                  </button>
                  <button
                    onClick={() => setScheduleView('24')}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      scheduleView === '24' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    24 meses
                  </button>
                </div>
                <div className="space-y-4">
                  {(scheduleView === '12' ? weekly12Plan : monthly24Plan).map((item) => (
                    <div key={item.week ?? item.period} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300">{item.week ?? item.period}</span>
                        {scheduleView === '12' ? <ListTodo size={16} className="text-zinc-500" /> : <Target size={16} className="text-zinc-500" />}
                      </div>
                      <h4 className="text-base font-bold text-white">{item.title}</h4>
                      <div className="mt-3 space-y-2 text-sm text-zinc-300">
                        {(item.focus ?? item.goals).map((line) => (
                          <div key={line} className="flex gap-3">
                            <CheckCircle2 size={15} className="mt-1 shrink-0 text-blue-400" />
                            <span>{line}</span>
                          </div>
                        ))}
                      </div>
                      {'output' in item && (
                        <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-400">
                          <span className="font-semibold text-zinc-200">Entrega:</span> {item.output}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-zinc-500">Checkpoints executivos e laboratorios foram movidos para a aba IPM x e-SUS para liberar espaco do roteiro principal.</p>
              </section>

              <section className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto_auto]">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar fase, curso, tema ou objetivo..."
                    className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 py-3 pl-11 pr-4 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-blue-500"
                  />
                </div>
                <button
                  onClick={() => setShowOnlyPending((value) => !value)}
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                    showOnlyPending ? 'border-blue-500 bg-blue-500/10 text-blue-300' : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <Filter size={16} />
                  {showOnlyPending ? 'Mostrando pendentes' : 'Mostrar so pendentes'}
                </button>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setRoadmapView('cards')}
                    className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      roadmapView === 'cards' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <BookOpen size={16} /> Cards
                  </button>
                  <button
                    onClick={() => setRoadmapView('kanban')}
                    className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      roadmapView === 'kanban' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <KanbanSquare size={16} /> Kanban
                  </button>
                </div>
              </section>

              {roadmapView === 'cards' ? (
                <div className="space-y-6">
                  {filteredPlan.map((phase) => {
                    const fullPhase = phaseById[phase.id];
                    const Icon = icons[phase.icon];
                    const accent = accentClasses(phase.accent);
                    const completedInPhase = fullPhase.courses.filter((course) => completedIds.has(course.id)).length;
                    const phaseProgress = fullPhase.courses.length ? Math.round((completedInPhase / fullPhase.courses.length) * 100) : 0;
                    const expanded = expandedPhases.has(phase.id);

                    return (
                      <section key={phase.id} className={`rounded-[28px] border border-zinc-800 bg-zinc-900 p-6 md:p-8 transition ${accent.card}`}>
                        <button onClick={() => togglePhase(phase.id)} className="flex w-full flex-col gap-5 text-left lg:flex-row lg:items-start lg:justify-between">
                          <div className="max-w-4xl">
                            <div className="mb-3 flex items-center gap-3">
                              <div className={`h-3 w-3 rounded-full shadow-lg ${accent.dot}`} />
                              <div className="flex items-center gap-3">
                                <div className="rounded-2xl bg-zinc-950 p-3 text-zinc-300">
                                  <Icon size={20} />
                                </div>
                                <div>
                                  <h3 className="text-xl font-bold text-white md:text-2xl">{phase.title}</h3>
                                  <p className="mt-1 text-sm text-zinc-400">{phase.objective}</p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-3">
                              <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${accent.pill}`}>{phase.estimatedHours}h estimadas</span>
                              <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300">
                                {completedInPhase}/{fullPhase.courses.length} cursos concluidos
                              </span>
                              <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300">Progresso da fase: {phaseProgress}%</span>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-3 text-zinc-400">
                            <ChevronDown size={18} className={`transition ${expanded ? 'rotate-180' : ''}`} />
                          </div>
                        </button>

                        {expanded && (
                          <div className="mt-6 space-y-4">
                            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4">
                              <label htmlFor={`note-${phase.id}`} className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
                                Notas da fase
                              </label>
                              <textarea
                                id={`note-${phase.id}`}
                                value={phaseNotes[phase.id] ?? ''}
                                onChange={(event) => updatePhaseNote(phase.id, event.target.value)}
                                placeholder="Anote decisoes, riscos, pontos tecnicos e proximas acoes desta fase..."
                                className="h-24 w-full resize-y rounded-2xl border border-zinc-800 bg-zinc-900 p-3 text-sm text-zinc-200 outline-none transition placeholder:text-zinc-500 focus:border-blue-500"
                              />
                            </div>

                            <div className="grid gap-4 xl:grid-cols-2">
                              {phase.courses.map((course) => {
                                const checked = completedIds.has(course.id);
                                const checklistItems = checklistItemsByCourse[course.id] ?? [];
                                const checklistStats = getChecklistStats(course.id);

                                return (
                                  <article key={course.id} className={`rounded-3xl border p-5 transition ${checked ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'}`}>
                                    <div className="flex items-start justify-between gap-4">
                                      <button onClick={() => toggleCourse(course.id)} className="flex items-start gap-3 text-left">
                                        {checked ? <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-400" size={20} /> : <Circle className="mt-0.5 shrink-0 text-zinc-600" size={20} />}
                                        <div>
                                          <div className="mb-2 flex flex-wrap items-center gap-2">
                                            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">{course.type}</span>
                                            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-300">{course.hours}h</span>
                                            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">{checklistStats.percent}% checklist</span>
                                          </div>
                                          <h4 className="text-base font-bold text-white">{course.title}</h4>
                                          <p className="mt-2 text-sm leading-6 text-zinc-400">{course.why}</p>
                                        </div>
                                      </button>
                                      <a href={course.link} target="_blank" rel="noreferrer" className="rounded-2xl border border-zinc-700 bg-zinc-900 p-2 text-zinc-300 transition hover:border-blue-500 hover:text-blue-300" aria-label={`Abrir ${course.title}`}>
                                        <ExternalLink size={16} />
                                      </a>
                                    </div>

                                    <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-3">
                                      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-zinc-400">
                                        <span>Checklist do curso</span>
                                        <span>
                                          {checklistStats.done}/{checklistStats.total}
                                        </span>
                                      </div>
                                      <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                                        <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" style={{ width: `${checklistStats.percent}%` }} />
                                      </div>
                                      <div className="space-y-2">
                                        {checklistItems.map((task, index) => {
                                          const taskId = `${course.id}::${index}`;
                                          const taskChecked = Boolean(checklistState[course.id]?.[taskId]);
                                          return (
                                            <button key={taskId} onClick={() => toggleChecklistItem(course.id, taskId)} className="flex w-full items-start gap-2 text-left">
                                              {taskChecked ? (
                                                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                                              ) : (
                                                <Circle size={14} className="mt-0.5 shrink-0 text-zinc-600" />
                                              )}
                                              <span className={`text-xs leading-5 ${taskChecked ? 'text-zinc-300 line-through' : 'text-zinc-400'}`}>{task}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </article>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              ) : (
                <div className="grid gap-4 xl:grid-cols-3">
                  <KanbanColumn
                    columnId="backlog"
                    title="Backlog"
                    items={kanbanItems.backlog}
                    tone="slate"
                    dragOver={dragOverColumnId === 'backlog'}
                    onDragOver={setDragOverColumnId}
                    onDragLeave={(columnId) => {
                      if (dragOverColumnId === columnId) {
                        setDragOverColumnId(null);
                        setDragOverItemId(null);
                      }
                    }}
                    onDrop={handleKanbanDrop}
                    onItemDragOver={(columnId, itemId) => {
                      setDragOverColumnId(columnId);
                      setDragOverItemId(itemId);
                    }}
                    onItemDrop={handleKanbanItemDrop}
                    dropTargetId={dragOverColumnId === 'backlog' ? dragOverItemId : null}
                    onItemDragStart={handleKanbanDragStart}
                    onItemDragEnd={() => {
                      setDraggedCourseId(null);
                      setDragOverColumnId(null);
                      setDragOverItemId(null);
                    }}
                  />
                  <KanbanColumn
                    columnId="inProgress"
                    title="Em andamento"
                    items={kanbanItems.inProgress}
                    tone="blue"
                    dragOver={dragOverColumnId === 'inProgress'}
                    onDragOver={setDragOverColumnId}
                    onDragLeave={(columnId) => {
                      if (dragOverColumnId === columnId) {
                        setDragOverColumnId(null);
                        setDragOverItemId(null);
                      }
                    }}
                    onDrop={handleKanbanDrop}
                    onItemDragOver={(columnId, itemId) => {
                      setDragOverColumnId(columnId);
                      setDragOverItemId(itemId);
                    }}
                    onItemDrop={handleKanbanItemDrop}
                    dropTargetId={dragOverColumnId === 'inProgress' ? dragOverItemId : null}
                    onItemDragStart={handleKanbanDragStart}
                    onItemDragEnd={() => {
                      setDraggedCourseId(null);
                      setDragOverColumnId(null);
                      setDragOverItemId(null);
                    }}
                  />
                  <KanbanColumn
                    columnId="done"
                    title="Concluido"
                    items={kanbanItems.done}
                    tone="emerald"
                    dragOver={dragOverColumnId === 'done'}
                    onDragOver={setDragOverColumnId}
                    onDragLeave={(columnId) => {
                      if (dragOverColumnId === columnId) {
                        setDragOverColumnId(null);
                        setDragOverItemId(null);
                      }
                    }}
                    onDrop={handleKanbanDrop}
                    onItemDragOver={(columnId, itemId) => {
                      setDragOverColumnId(columnId);
                      setDragOverItemId(itemId);
                    }}
                    onItemDrop={handleKanbanItemDrop}
                    dropTargetId={dragOverColumnId === 'done' ? dragOverItemId : null}
                    onItemDragStart={handleKanbanDragStart}
                    onItemDragEnd={() => {
                      setDraggedCourseId(null);
                      setDragOverColumnId(null);
                      setDragOverItemId(null);
                    }}
                  />
                </div>
              )}
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className="mx-auto max-w-7xl">
              <header className="mb-8">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-300">
                  <ArrowRightLeft size={16} /> Blocos para comparacao estruturada
                </div>
                <h2 className="text-3xl font-extrabold text-white md:text-4xl">IPM x e-SUS APS</h2>
              </header>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {comparisonBlocks.map((block) => {
                  const Icon = icons[block.icon];
                  return (
                    <section key={block.title} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="rounded-2xl bg-zinc-950 p-3 text-blue-300">
                          <Icon size={18} />
                        </div>
                        <h3 className="text-base font-bold text-white">{block.title}</h3>
                      </div>
                      <ul className="space-y-3 text-sm text-zinc-300">
                        {block.items.map((item) => (
                          <li key={item} className="flex gap-3 leading-6">
                            <CheckCircle2 size={15} className="mt-1 shrink-0 text-blue-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>

              <section className="mt-8 rounded-[28px] border border-zinc-800 bg-zinc-900 p-6 md:p-8">
                <h3 className="mb-2 text-xl font-bold text-white">Checkpoints executivos (opcional)</h3>
                <p className="mb-5 text-sm text-zinc-400">Itens praticos para transformar estudo em entregas reais de consultoria. Deixei aqui para nao poluir a tela principal.</p>
                <div className="grid gap-4 lg:grid-cols-2">
                  {quickLabs.map((lab) => (
                    <article key={lab.title} className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                      <h4 className="text-base font-bold text-white">{lab.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">{lab.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'management' && (
            <div className="mx-auto max-w-7xl">
              <header className="mb-8">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-300">
                  <Building2 size={16} /> Proximos passos apos SUS/APS e consultoria
                </div>
                <h2 className="text-3xl font-extrabold text-white md:text-4xl">Rotas gerenciais</h2>
              </header>
              <div className="mb-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setRouteTab('minas')}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${routeTab === 'minas' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'}`}
                >
                  Minas Gerais
                </button>
                <button
                  onClick={() => setRouteTab('brasil')}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${routeTab === 'brasil' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'}`}
                >
                  Fora de Minas
                </button>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {managerialRoutes[routeTab].map((route) => (
                  <article key={route.title} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="rounded-2xl bg-zinc-950 p-3 text-blue-300">{route.type.toLowerCase().includes('hospitalar') ? <Hospital size={18} /> : <Building2 size={18} />}</div>
                      <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">{route.type}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{route.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{route.description}</p>
                    <a href={route.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
                      Abrir pagina oficial
                      <ExternalLink size={16} />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'library' && (
            <div className="mx-auto max-w-7xl">
              <header className="mb-8">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-300">
                  <Library size={16} /> Fontes oficiais e materiais de apoio
                </div>
                <h2 className="text-3xl font-extrabold text-white md:text-4xl">Biblioteca oficial</h2>
              </header>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {officialLinks.map((item) => (
                  <a key={item.title} href={item.url} target="_blank" rel="noreferrer" className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-blue-500/30 hover:bg-zinc-900/80">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <div className="rounded-2xl bg-zinc-950 p-3 text-blue-300">
                        <FolderKanban size={18} />
                      </div>
                      <ExternalLink size={16} className="text-zinc-500 transition group-hover:text-blue-300" />
                    </div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{item.description}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
