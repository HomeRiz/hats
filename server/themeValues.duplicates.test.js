import { describe, expect, it } from 'vitest';
import { loadThemeYaml } from './themeValues.js';

describe('loadThemeYaml with a repeated key', () => {
  it('keeps the last value, as Home Assistant does', () => {
    expect(loadThemeYaml('Vintage:\n  accent-color: red\n  accent-color: blue\n')).toEqual({
      Vintage: { 'accent-color': 'blue' },
    });
  });
});
