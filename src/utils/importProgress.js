import { sanitizarSus } from './susProgress';

const VALID_COLUMNS = new Set(['backlog', 'inProgress', 'done']);

function normalizeColumn(value) {
  if (typeof value !== 'string') return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'done') return 'done';
  if (normalized === 'inprogress' || normalized === 'in_progress' || normalized === 'in progress' || normalized === 'em andamento') return 'inProgress';
  if (normalized === 'backlog' || normalized === 'pendente') return 'backlog';
  return null;
}

export function buildInitialKanbanStatus(studyPlan, completedIds) {
  const statusById = {};

  studyPlan.forEach((phase) => {
    const phaseCourses = phase.courses ?? [];
    const hasCompletedInPhase = phaseCourses.some((course) => completedIds.has(course.id));

    phaseCourses.forEach((course) => {
      if (completedIds.has(course.id)) {
        statusById[course.id] = 'done';
      } else {
        statusById[course.id] = hasCompletedInPhase ? 'inProgress' : 'backlog';
      }
    });
  });

  return statusById;
}

export function buildBacklogKanbanStatus(studyPlan) {
  const statusById = {};
  studyPlan.forEach((phase) => {
    (phase.courses ?? []).forEach((course) => {
      statusById[course.id] = 'backlog';
    });
  });
  return statusById;
}

export function buildKanbanOrderByColumn(studyPlan, kanbanStatusById) {
  const orderByColumn = {
    backlog: [],
    inProgress: [],
    done: [],
  };

  studyPlan.forEach((phase) => {
    (phase.courses ?? []).forEach((course) => {
      const status = kanbanStatusById?.[course.id];
      const safeStatus = VALID_COLUMNS.has(status) ? status : 'backlog';
      orderByColumn[safeStatus].push(course.id);
    });
  });

  return orderByColumn;
}

function sanitizeKanbanStatus(rawMap, validCourseIds) {
  const clean = {};
  if (!rawMap || typeof rawMap !== 'object') return clean;

  Object.entries(rawMap).forEach(([courseId, column]) => {
    if (!validCourseIds.has(courseId)) return;
    const normalized = normalizeColumn(column);
    if (!normalized) return;
    clean[courseId] = normalized;
  });

  return clean;
}

function sanitizeKanbanOrder(rawOrder, fallbackOrderByColumn) {
  const columns = ['backlog', 'inProgress', 'done'];
  if (!rawOrder || typeof rawOrder !== 'object') return fallbackOrderByColumn;

  const result = {
    backlog: [],
    inProgress: [],
    done: [],
  };
  const usedIds = new Set();

  columns.forEach((column) => {
    const fallback = fallbackOrderByColumn[column] ?? [];
    const allowed = new Set(fallback);
    const preferred = Array.isArray(rawOrder[column]) ? rawOrder[column] : [];

    preferred.forEach((courseId) => {
      if (typeof courseId !== 'string') return;
      if (!allowed.has(courseId)) return;
      if (usedIds.has(courseId)) return;
      result[column].push(courseId);
      usedIds.add(courseId);
    });

    fallback.forEach((courseId) => {
      if (usedIds.has(courseId)) return;
      result[column].push(courseId);
      usedIds.add(courseId);
    });
  });

  return result;
}

function sanitizeChecklistState(rawState, validCourseIds) {
  const clean = {};
  if (!rawState || typeof rawState !== 'object') return clean;

  Object.entries(rawState).forEach(([courseId, courseState]) => {
    if (!validCourseIds.has(courseId)) return;
    if (!courseState || typeof courseState !== 'object') return;

    const checkedItems = {};
    Object.entries(courseState).forEach(([taskId, value]) => {
      if (typeof taskId !== 'string') return;
      checkedItems[taskId] = Boolean(value);
    });

    clean[courseId] = checkedItems;
  });

  return clean;
}

function sanitizePhaseNotes(rawNotes, validPhaseIds) {
  const clean = {};
  if (!rawNotes || typeof rawNotes !== 'object') return clean;

  Object.entries(rawNotes).forEach(([phaseId, note]) => {
    if (!validPhaseIds.has(phaseId)) return;
    if (typeof note !== 'string') return;
    clean[phaseId] = note.slice(0, 5000);
  });

  return clean;
}

function extractCompletedIdsFromRows(rows, idLookupByTitleLink, idLookupByTitle, validCourseIds) {
  const extracted = new Set();
  if (!Array.isArray(rows)) return extracted;

  rows.forEach((row) => {
    if (!row || typeof row !== 'object') return;

    const rawStatus = String(row.status ?? '').toLowerCase();
    const isDone = rawStatus.includes('conclu') || rawStatus === 'done';
    if (!isDone) return;

    const possibleId = row.id ?? row.courseId ?? row.cursoId;
    if (typeof possibleId === 'string' && validCourseIds.has(possibleId)) {
      extracted.add(possibleId);
      return;
    }

    const title = typeof row.title === 'string' ? row.title.trim() : '';
    const link = typeof row.link === 'string' ? row.link.trim() : '';

    if (title && link) {
      const byTitleAndLink = idLookupByTitleLink.get(`${title}|||${link}`);
      if (byTitleAndLink) {
        extracted.add(byTitleAndLink);
        return;
      }
    }

    if (title) {
      const byTitle = idLookupByTitle.get(title);
      if (byTitle) extracted.add(byTitle);
    }
  });

  return extracted;
}

export function parseProgressJsonImport(rawText, allCourses, studyPlan) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('JSON invalido. Verifique o arquivo e tente novamente.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Estrutura invalida: o arquivo nao contem um objeto JSON.');
  }

  const validCourseIds = new Set(allCourses.map((course) => course.id));
  const validPhaseIds = new Set(studyPlan.map((phase) => phase.id));
  const idLookupByTitleLink = new Map(allCourses.map((course) => [`${course.title}|||${course.link}`, course.id]));
  const idLookupByTitle = new Map(allCourses.map((course) => [course.title, course.id]));

  const completedIds = new Set();

  if (Array.isArray(parsed.completedIds)) {
    parsed.completedIds.forEach((id) => {
      if (typeof id === 'string' && validCourseIds.has(id)) completedIds.add(id);
    });
  }

  extractCompletedIdsFromRows(parsed.data, idLookupByTitleLink, idLookupByTitle, validCourseIds).forEach((id) => completedIds.add(id));

  const defaultKanban = buildInitialKanbanStatus(studyPlan, completedIds);
  const importedKanban = sanitizeKanbanStatus(parsed.kanbanStatusById, validCourseIds);
  const kanbanStatusById = { ...defaultKanban, ...importedKanban };

  Object.entries(kanbanStatusById).forEach(([courseId, column]) => {
    if (!VALID_COLUMNS.has(column)) return;
    if (column === 'done') completedIds.add(courseId);
  });

  completedIds.forEach((courseId) => {
    kanbanStatusById[courseId] = 'done';
  });

  const defaultKanbanOrderByColumn = buildKanbanOrderByColumn(studyPlan, kanbanStatusById);
  const kanbanOrderByColumn = sanitizeKanbanOrder(parsed.kanbanOrderByColumn, defaultKanbanOrderByColumn);

  const checklistState = sanitizeChecklistState(parsed.checklistState, validCourseIds);
  const phaseNotes = sanitizePhaseNotes(parsed.phaseNotes, validPhaseIds);

  return {
    completedIds,
    kanbanStatusById,
    kanbanOrderByColumn,
    checklistState,
    phaseNotes,
    // Arquivos antigos nao tem este campo: null preserva a trilha atual.
    sus: parsed.sus ? sanitizarSus(parsed.sus) : null,
    importedCourseCount: completedIds.size,
  };
}
