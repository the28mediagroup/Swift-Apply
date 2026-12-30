import { createSeedState } from '../data/seedData';
import { SwiftApplyState } from '../types';

export const STORAGE_KEY = 'swift_apply_state_v1';

export function loadState(): SwiftApplyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createSeedState();
    }
    const parsed = JSON.parse(raw) as Partial<SwiftApplyState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile || !parsed.settings) {
      return createSeedState();
    }
    const fallback = createSeedState();
    return {
      version: 1,
      profile: {
        ...fallback.profile,
        ...parsed.profile,
        experience: Array.isArray(parsed.profile.experience)
          ? parsed.profile.experience
          : [],
      },
      settings: {
        ...fallback.settings,
        ...parsed.settings,
      },
      progress: {
        ...fallback.progress,
        ...(parsed.progress ?? {}),
      },
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
      savedJobIds: Array.isArray(parsed.savedJobIds) ? parsed.savedJobIds : [],
      hasBeenCleared: Boolean(parsed.hasBeenCleared),
    };
  } catch {
    return createSeedState();
  }
}

export function saveState(state: SwiftApplyState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions safely
  }
}

export function clearStoredState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions safely
  }
}
