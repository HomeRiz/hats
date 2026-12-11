import type { ActivateOutcome } from './haFrontend';

export const ACTIVATE_MESSAGES: Record<ActivateOutcome, string> = {
  applied: 'Theme applied.',
  'not-loaded': 'Home Assistant has not loaded this theme yet. Check HA Doctor, then try again.',
  unavailable: 'Open HATS inside Home Assistant to apply themes from here.',
};
