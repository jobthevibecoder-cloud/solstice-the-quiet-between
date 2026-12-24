import { describe, expect, it } from 'vitest';
import { canRestoreSignal, clearWisp, collectEcho, createQuestState, restoreSignal } from './quest';

describe('Chapter 01 quest rules', () => {
  it('does not count the same memory twice', () => {
    const start = createQuestState();
    const once = collectEcho(start, 'station');
    const twice = collectEcho(once, 'station');
    expect(twice.echoes).toEqual(['station']);
  });

  it('keeps the lighthouse locked until all echoes and wisps are cleared', () => {
    let state = createQuestState();
    state = collectEcho(state, 'station');
    state = collectEcho(state, 'tidepool');
    state = collectEcho(state, 'cinema');
    expect(canRestoreSignal(state)).toBe(false);
    state = clearWisp(clearWisp(clearWisp(state)));
    expect(canRestoreSignal(state)).toBe(true);
    expect(restoreSignal(state).signalRestored).toBe(true);
  });

  it('caps wisp progress at three', () => {
    const state = clearWisp(clearWisp(clearWisp(clearWisp(createQuestState()))));
    expect(state.wispsCleared).toBe(3);
  });
});
