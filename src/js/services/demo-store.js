const storageKey = 'teamfolio-demo-v1';

export function readState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

export function updateState(changes) {
  const state = { ...readState(), ...changes };
  localStorage.setItem(storageKey, JSON.stringify(state));
  return state;
}

export function updateSubmission(id, changes) {
  const state = readState();
  const submissions = { ...state.submissions };
  submissions[id] = { ...submissions[id], ...changes };
  return updateState({ submissions });
}

export const sampleProject = 'Smart Campus Management System';
export const demoCode = 'SCMS-2026-IT';
