import { test, expect } from "vitest";
import { getActiveFlows } from "../../src/features/labs/airflow/airflowModel";
test("ordered intake and exhaust paths", () => {
  const off = { front: false, top: false, rear: false };
  expect(getActiveFlows(off)).toEqual([]);
  expect(getActiveFlows({ ...off, front: true })).toEqual(["front-intake"]);
  expect(getActiveFlows({ ...off, top: true })).toEqual(["top-exhaust"]);
  expect(getActiveFlows({ ...off, rear: true })).toEqual(["rear-exhaust"]);
  expect(getActiveFlows({ front: true, top: true, rear: true })).toEqual([
    "front-intake",
    "top-exhaust",
    "rear-exhaust",
  ]);
});
