import { describe, expect, it } from 'vitest';
import { activateThemeInHa } from './haFrontend';

function fakeHost(themes: Record<string, unknown>) {
  const element = Object.assign(new EventTarget(), { hass: { themes: { themes } } });
  const seen: unknown[] = [];
  element.addEventListener('settheme', (event) => seen.push((event as CustomEvent).detail));
  const host = { document: { querySelector: () => element } };
  return { host, element, seen };
}

describe('activateThemeInHa', () => {
  it('asks Home Assistant to switch to a loaded theme', async () => {
    const { host, seen } = fakeHost({ Forest: {} });
    expect(await activateThemeInHa('Forest', { host })).toBe('applied');
    expect(seen).toEqual([{ theme: 'Forest' }]);
  });

  it('waits for Home Assistant to load a theme that was just written', async () => {
    const themes: Record<string, unknown> = {};
    const { host, seen } = fakeHost(themes);
    setTimeout(() => { themes.Late = {}; }, 20);
    expect(await activateThemeInHa('Late', { host, timeoutMs: 500, intervalMs: 10 })).toBe('applied');
    expect(seen).toHaveLength(1);
  });

  it('does not switch to a theme that never loads', async () => {
    const { host, seen } = fakeHost({});
    expect(await activateThemeInHa('toString', { host, timeoutMs: 30, intervalMs: 10 })).toBe('not-loaded');
    expect(seen).toHaveLength(0);
  });

  it('reports when there is no Home Assistant around the page', async () => {
    expect(await activateThemeInHa('Forest', { host: null })).toBe('unavailable');
  });
});
