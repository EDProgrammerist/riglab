import { test, expect } from "vitest";
import {
  initial,
  reducePlayer as reduce,
} from "../../src/features/player/playerReducer";
const running = { index: 1, playing: true };
test("manual navigation pauses and clamps", () => {
  expect(initial).toEqual({ index: 0, playing: false });
  expect(reduce({ ...initial, playing: true }, { type: "NEXT" }, 3)).toEqual({
    index: 1,
    playing: false,
  });
  expect(reduce(initial, { type: "PREVIOUS" }, 3)).toEqual(initial);
  expect(reduce(running, { type: "PREVIOUS" }, 3)).toEqual(initial);
  for (const index of [-1, 99, 1])
    expect(reduce(running, { type: "GOTO", index }, 3)).toEqual({
      index: index === 99 ? 2 : index === 1 ? 1 : 0,
      playing: false,
    });
  for (const index of [NaN, 1.2])
    expect(reduce(running, { type: "GOTO", index }, 3)).toEqual(running);
  for (const type of ["REPLAY", "RESET"] as const)
    expect(reduce(running, { type }, 3)).toEqual(initial);
});
test("ticks stop at last and ignore paused or empty", () => {
  const last = { index: 2, playing: false };
  expect(reduce(last, { type: "PLAY" }, 3)).toEqual(last);
  expect(reduce(initial, { type: "TICK" }, 3)).toEqual(initial);
  expect(reduce(running, { type: "TICK" }, 3)).toEqual(last);
  expect(reduce(running, { type: "NEXT" }, 0)).toEqual(initial);
});
