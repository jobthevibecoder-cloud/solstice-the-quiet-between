export type EchoId = 'station' | 'tidepool' | 'cinema';

export interface QuestState {
  echoes: EchoId[];
  wispsCleared: number;
  signalRestored: boolean;
}

export const createQuestState = (): QuestState => ({
  echoes: [],
  wispsCleared: 0,
  signalRestored: false
});

export function collectEcho(state: QuestState, id: EchoId): QuestState {
  if (state.echoes.includes(id)) return state;
  return { ...state, echoes: [...state.echoes, id] };
}

export function clearWisp(state: QuestState): QuestState {
  return { ...state, wispsCleared: Math.min(3, state.wispsCleared + 1) };
}

export function canRestoreSignal(state: QuestState): boolean {
  return state.echoes.length === 3 && state.wispsCleared === 3 && !state.signalRestored;
}

export function restoreSignal(state: QuestState): QuestState {
  return canRestoreSignal(state) ? { ...state, signalRestored: true } : state;
}
