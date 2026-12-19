import type { RuleResult, Selection } from "./catalog";
function compare(
  id: RuleResult["id"],
  part: string | undefined,
  slot: string | undefined,
): RuleResult {
  if (!part || !slot)
    return {
      id,
      status: "unknown",
      explanation: "A selected part lacks this specification.",
    };
  return part === slot
    ? { id, status: "compatible", explanation: "Both specify " + part + "." }
    : {
        id,
        status: "incompatible",
        explanation: part + " does not match " + slot + ".",
      };
}
export function evaluateCompatibility({
  cpu,
  board,
  memory,
}: Selection): readonly RuleResult[] {
  return [
    cpu && board
      ? compare("cpu-socket", cpu.socket, board.socket)
      : {
          id: "cpu-socket",
          status: "not-selected",
          explanation: "Choose a CPU and board.",
        },
    memory && board
      ? compare("memory-family", memory.memoryFamily, board.memoryFamily)
      : {
          id: "memory-family",
          status: "not-selected",
          explanation: "Choose memory and a board.",
        },
  ];
}
export function summarize(results: readonly RuleResult[]): string {
  if (results.some((r) => r.status === "incompatible")) return "Mismatch found";
  return results.length === 2 && results.every((r) => r.status === "compatible")
    ? "Both modeled checks pass"
    : "Insufficient information";
}
