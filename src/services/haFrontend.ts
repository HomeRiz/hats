export type ActivateOutcome = 'applied' | 'not-loaded' | 'unavailable';

type HassElement = EventTarget & { hass?: { themes?: { themes?: Record<string, unknown> } } };
export type HaHost = { document: { querySelector(selector: string): unknown } };

interface ActivateOptions {
  host?: HaHost | null;
  timeoutMs?: number;
  intervalMs?: number;
}

function parentWindow(): HaHost | null {
  if (typeof window === 'undefined' || window.parent === window) return null;
  return window.parent;
}

function homeAssistantElement(host: HaHost | null): HassElement | null {
  try {
    return (host?.document.querySelector('home-assistant') as HassElement | null) ?? null;
  } catch {
    return null;
  }
}

export async function activateThemeInHa(name: string, options: ActivateOptions = {}): Promise<ActivateOutcome> {
  const { host = parentWindow(), timeoutMs = 10000, intervalMs = 250 } = options;
  const element = homeAssistantElement(host);
  if (!element?.hass) return 'unavailable';

  const deadline = Date.now() + timeoutMs;
  while (!Object.prototype.hasOwnProperty.call(element.hass?.themes?.themes ?? {}, name)) {
    if (Date.now() >= deadline) return 'not-loaded';
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  element.dispatchEvent(new CustomEvent('settheme', { detail: { theme: name }, bubbles: true, composed: true }));
  return 'applied';
}
