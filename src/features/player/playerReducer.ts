export interface PlayerState {
  index: number;
  playing: boolean;
  paused?: true;
}
export type PlayerAction =
  | { type: "PLAY" }
  | { type: "PAUSE" }
  | { type: "NEXT" }
  | { type: "PREVIOUS" }
  | { type: "GOTO"; index: number }
  | { type: "REPLAY" }
  | { type: "TICK" }
  | { type: "RESET" };

export const initial: PlayerState = { index: 0, playing: false };
export function reducePlayer(
  state: PlayerState,
  action: PlayerAction,
  stepCount: number,
): PlayerState {
  if (stepCount <= 0) return initial;
  const last = stepCount - 1;
  const seek = (index: number) => ({
    index: Math.max(0, Math.min(index, last)),
    playing: false,
  });
  switch (action.type) {
    case "RESET":
    case "REPLAY":
      return initial;
    case "NEXT":
      return seek(state.index + 1);
    case "PREVIOUS":
      return seek(state.index - 1);
    case "GOTO":
      return Number.isInteger(action.index) ? seek(action.index) : state;
    case "PLAY":
      return { index: state.index, playing: state.index < last };
    case "PAUSE":
      return state.playing
        ? { index: state.index, playing: false, paused: true }
        : state;
    case "TICK":
      return state.playing
        ? {
            index: Math.min(last, state.index + 1),
            playing: state.index + 1 < last,
          }
        : state;
  }
}
