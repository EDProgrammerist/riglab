import { test, expect } from "vitest";
import {
  evaluateCompatibility,
  summarize,
} from "../../src/features/labs/compatibility/evaluateCompatibility";
import type { Selection } from "../../src/features/labs/compatibility/catalog";
const cpu = { id: "CPU-A", label: "A", socket: "S-A" } as const;
const memory = { id: "Memory-5", label: "5", memoryFamily: "DDR5" } as const;
const board = {
  id: "Board-A",
  label: "A",
  socket: "S-A",
  memoryFamily: "DDR5",
} as const;
const other = { id: "CPU-B", label: "B", socket: "S-B" } as const;
function statuses(selection: Selection) {
  return evaluateCompatibility(selection).map((result) => result.status);
}
test("independent matches and mismatches", () => {
  expect(statuses({ cpu, memory, board })).toEqual([
    "compatible",
    "compatible",
  ]);
  expect(
    statuses({
      cpu: other,
      memory: { id: "Memory-4", label: "4", memoryFamily: "DDR4" },
      board,
    }),
  ).toEqual(["incompatible", "incompatible"]);
  expect(statuses({ cpu: other, memory, board })).toEqual([
    "incompatible",
    "compatible",
  ]);
  expect(
    statuses({ cpu, memory, board: { ...board, memoryFamily: "DDR4" } }),
  ).toEqual(["compatible", "incompatible"]);
});
test("unknown and missing are distinct", () => {
  expect(statuses({ cpu, memory })).toEqual(["not-selected", "not-selected"]);
  expect(statuses({ cpu, board })).toEqual(["compatible", "not-selected"]);
  expect(statuses({ memory, board })).toEqual(["not-selected", "compatible"]);
  expect(
    statuses({ cpu, memory, board: { id: "Board-U", label: "U" } }),
  ).toEqual(["unknown", "unknown"]);
  expect(
    summarize(
      evaluateCompatibility({
        cpu: other,
        board,
        memory: { id: "empty", label: "?" },
      }),
    ),
  ).toMatch(/mismatch/i);
});
