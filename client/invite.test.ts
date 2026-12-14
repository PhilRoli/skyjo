import { describe, expect, it } from 'vitest';
import { inviteUrl } from './invite';

describe('inviteUrl', () => {
  it('keeps the game base path so the link opens Skyjo, not the launcher', () => {
    expect(inviteUrl('https://games.rolinek.at', '/skyjo/', 'ABCD')).toBe('https://games.rolinek.at/skyjo/?raum=ABCD');
  });
  it('works for a root base', () => {
    expect(inviteUrl('http://localhost:4400', '/', 'ABCD')).toBe('http://localhost:4400/?raum=ABCD');
  });
});
