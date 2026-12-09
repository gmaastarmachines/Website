import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PATTERN_ID,
  DEFAULT_THEME_ID,
  SITE_THEMES,
  SURFACE_PATTERNS,
  getPatternDefinition,
  getThemeDefinition,
  getThemesByMode,
  resolveSiteThemeId,
  resolveSurfacePatternId,
} from './themeConfig';

test('SITE_THEMES exposes 9 distinct themes (4 light, 5 dark industrial) with midnight-industrial default', () => {
  assert.equal(SITE_THEMES.length, 9);
  assert.equal(DEFAULT_THEME_ID, 'midnight-industrial');
  assert.equal(DEFAULT_PATTERN_ID, 'grid');
  assert.equal(getThemesByMode('light').length, 4);
  assert.equal(getThemesByMode('dark').length, 5);
  const ids = new Set(SITE_THEMES.map((t) => t.id));
  assert.equal(ids.size, 9);
});

test('SURFACE_PATTERNS exposes 6 distinct engineering patterns and every theme uses a valid default', () => {
  assert.equal(SURFACE_PATTERNS.length, 6);
  const patternIds = new Set(SURFACE_PATTERNS.map((p) => p.id));
  assert.equal(patternIds.size, 6);
  for (const theme of SITE_THEMES) {
    assert.equal(patternIds.has(theme.defaultPattern), true);
    assert.equal(theme.swatches.length, 3);
  }
});

test('resolveSiteThemeId returns valid theme or falls back to default', () => {
  assert.equal(resolveSiteThemeId('white-dot'), 'white-dot');
  assert.equal(resolveSiteThemeId('steel-blue'), 'steel-blue');
  assert.equal(resolveSiteThemeId('titanium-light'), 'titanium-light');
  assert.equal(resolveSiteThemeId('midnight-industrial'), 'midnight-industrial');
  assert.equal(resolveSiteThemeId('graphite-amber'), 'graphite-amber');
  assert.equal(resolveSiteThemeId('obsidian-crimson'), 'obsidian-crimson');
  assert.equal(resolveSiteThemeId('emerald-encoder'), 'emerald-encoder');
  assert.equal(resolveSiteThemeId('slate-bronze'), 'slate-bronze');
  assert.equal(resolveSiteThemeId('unknown-theme'), DEFAULT_THEME_ID);
  assert.equal(resolveSiteThemeId(null), DEFAULT_THEME_ID);
});

test('resolveSurfacePatternId and getPatternDefinition handle valid and fallback values', () => {
  assert.equal(resolveSurfacePatternId('hatch'), 'hatch');
  assert.equal(resolveSurfacePatternId('dual-grid'), 'dual-grid');
  assert.equal(resolveSurfacePatternId('mesh'), 'mesh');
  assert.equal(resolveSurfacePatternId('none'), 'none');
  assert.equal(resolveSurfacePatternId('invalid', 'dots'), 'dots');
  assert.equal(resolveSurfacePatternId(null), DEFAULT_PATTERN_ID);
  assert.equal(getPatternDefinition('mesh').shortLabel, 'Mesh');
});

test('getThemeDefinition matches light and dark modes and default patterns accurately', () => {
  assert.equal(getThemeDefinition('white-grid').mode, 'light');
  assert.equal(getThemeDefinition('titanium-light').mode, 'light');
  assert.equal(getThemeDefinition('midnight-industrial').mode, 'dark');
  assert.equal(getThemeDefinition('graphite-amber').mode, 'dark');
  assert.equal(getThemeDefinition('graphite-amber').defaultPattern, 'dots');
  assert.equal(getThemeDefinition('obsidian-crimson').defaultPattern, 'hatch');
  assert.equal(getThemeDefinition('emerald-encoder').defaultPattern, 'dual-grid');
  assert.equal(getThemeDefinition('slate-bronze').defaultPattern, 'mesh');
});
