export interface FanState {
  front: boolean;
  top: boolean;
  rear: boolean;
}
export type FlowId = "front-intake" | "top-exhaust" | "rear-exhaust";
export const fans = [
  { key: "front", id: "front-intake", name: "Front intake" },
  { key: "top", id: "top-exhaust", name: "Top exhaust" },
  { key: "rear", id: "rear-exhaust", name: "Rear exhaust" },
] as const;
export const initialFans: FanState = { front: true, top: true, rear: true };
export function getActiveFlows(state: FanState): readonly FlowId[] {
  return fans.filter((f) => state[f.key]).map((f) => f.id);
}
