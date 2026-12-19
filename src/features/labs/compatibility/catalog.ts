export type Socket = "S-A" | "S-B";
export type MemoryFamily = "DDR4" | "DDR5";
export interface Cpu {
  id: string;
  label: string;
  socket?: Socket;
}
export interface Board {
  id: string;
  label: string;
  socket?: Socket;
  memoryFamily?: MemoryFamily;
}
export interface Memory {
  id: string;
  label: string;
  memoryFamily?: MemoryFamily;
}
export interface Selection {
  cpu?: Cpu;
  board?: Board;
  memory?: Memory;
}
export type RuleStatus =
  "compatible" | "incompatible" | "unknown" | "not-selected";
export interface RuleResult {
  id: "cpu-socket" | "memory-family";
  status: RuleStatus;
  explanation: string;
}

export const cpus: readonly Cpu[] = [
  { id: "CPU-A", label: "CPU-A · S-A", socket: "S-A" },
  { id: "CPU-B", label: "CPU-B · S-B", socket: "S-B" },
];
export const boards: readonly Board[] = [
  {
    id: "Board-A",
    label: "Board-A · S-A / DDR5",
    socket: "S-A",
    memoryFamily: "DDR5",
  },
  {
    id: "Board-B",
    label: "Board-B · S-B / DDR4",
    socket: "S-B",
    memoryFamily: "DDR4",
  },
  { id: "Board-U", label: "Board-U · Specs unknown" },
];
export const modules: readonly Memory[] = [
  { id: "Memory-4", label: "Memory-4 · DDR4", memoryFamily: "DDR4" },
  { id: "Memory-5", label: "Memory-5 · DDR5", memoryFamily: "DDR5" },
];
