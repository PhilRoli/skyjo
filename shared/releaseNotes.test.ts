import { describe, expect, it } from 'vitest';
import { RELEASE_NOTES } from './releaseNotes';

const parts = (v: string) => v.split('.').map(Number);

describe('release notes', () => {
  it('lists releases newest first with semver versions and at least one item each', () => {
    expect(RELEASE_NOTES.length).toBeGreaterThan(0);
    for (const r of RELEASE_NOTES) {
      expect(r.version).toMatch(/^\d+\.\d+\.\d+$/);
      for (const lang of ['de', 'en'] as const) {
        expect(r.title[lang].length).toBeGreaterThan(0);
        expect(r.items[lang].every((i) => i.length > 0)).toBe(true);
      }
      expect(r.items.de.length).toBeGreaterThan(0);
      expect(r.items.en.length).toBe(r.items.de.length);
    }
    for (let i = 1; i < RELEASE_NOTES.length; i++) {
      const [a, b] = [parts(RELEASE_NOTES[i - 1].version), parts(RELEASE_NOTES[i].version)];
      const newer = a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
      expect(newer).toBeGreaterThan(0);
    }
  });

  it('announces the extreme bot in 1.8.0', () => {
    const r = RELEASE_NOTES.find((n) => n.version === '1.8.0')!;
    expect(r.items.de.join(' ')).toMatch(/Extrem/);
    expect(r.items.en.join(' ')).toMatch(/Extreme/);
  });

  it('has the spectator and bot release as 1.3.0 below 1.3.1 and everything before it as 1.2.0', () => {
    const versions = RELEASE_NOTES.map((r) => r.version);
    const from = versions.indexOf('1.8.3');
    expect(versions.slice(from, from + 17)).toEqual(['1.8.3', '1.8.2', '1.8.1', '1.8.0', '1.7.0', '1.6.5', '1.6.4', '1.6.3', '1.6.2', '1.6.1', '1.6.0', '1.5.1', '1.5.0', '1.4.0', '1.3.1', '1.3.0', '1.2.0']);
    const r = RELEASE_NOTES[from + 15];
    expect(r.items.de.join(' ')).toMatch(/Zuschauer/);
    expect(r.items.de.join(' ')).toMatch(/Bot/);
    expect(r.items.en.join(' ')).toMatch(/spectator/i);
    expect(r.items.en.join(' ')).toMatch(/bot/i);
  });
});
