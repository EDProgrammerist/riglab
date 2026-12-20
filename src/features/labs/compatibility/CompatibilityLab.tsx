import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Status } from "../../../components/ui/Status";
import { Mainboard, BoardParts } from "../../../visuals/primitives/Mainboard";
import { Callout } from "../../../visuals/primitives/Annotations";
import { LabLayout } from "../LabLayout";
import {
  boards,
  cpus,
  modules,
  type Selection,
  type RuleStatus,
} from "./catalog";
import { evaluateCompatibility, summarize } from "./evaluateCompatibility";
const labels: Record<RuleStatus, string> = {
  "not-selected": "Not selected",
  unknown: "Unknown",
  incompatible: "Incompatible",
  compatible: "Compatible",
};
function Picker({
  label,
  value,
  options,
  onPick,
}: {
  label: string;
  value: string | undefined;
  options: readonly { id: string; label: string }[];
  onPick: (id: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value ?? ""} onChange={(e) => onPick(e.target.value)}>
        <option value="">Choose a part</option>
        {options.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>
    </label>
  );
}
export default function CompatibilityLab() {
  const [parts, setParts] = useState<Selection>({});
  const results = evaluateCompatibility(parts);
  const fitted = results
    .filter((r) => r.status === "compatible")
    .map((r) => (r.id === "cpu-socket" ? "cpu-socket" : "memory-slots"));
  const diagram = (
    <>
      <g transform="matrix(1 .19 -.16 1 256 78)">
        <Mainboard />
        <BoardParts parts={fitted} reducedMotion />
      </g>
      <Callout x={379} y={190} level={140} label="CPU" right={false} />
      <Callout x={586} y={225} level={180} label="RAM" right />
      {results.map((r, i) => (
        <text
          key={r.id}
          x={i ? 810 : 131}
          y={i ? 236 : 196}
          fill="var(--ink)"
          className="match-label"
          fontSize="22"
          textAnchor="middle"
        >
          {labels[r.status]}
        </text>
      ))}
    </>
  );
  return (
    <LabLayout
      title="Component compatibility"
      notice="Fictional parts only. The diagram fits a part when its modeled attribute matches."
      diagramLabel="Example board showing parts that match the selected specifications"
      diagram={diagram}
    >
      <div className="part-pickers">
        <Picker
          label="CPU"
          value={parts.cpu?.id}
          options={cpus}
          onPick={(id) =>
            setParts({ ...parts, cpu: cpus.find((p) => p.id === id) })
          }
        />
        <Picker
          label="Motherboard"
          value={parts.board?.id}
          options={boards}
          onPick={(id) =>
            setParts({ ...parts, board: boards.find((p) => p.id === id) })
          }
        />
        <Picker
          label="Memory"
          value={parts.memory?.id}
          options={modules}
          onPick={(id) =>
            setParts({ ...parts, memory: modules.find((p) => p.id === id) })
          }
        />
      </div>
      <Status>{summarize(results)}</Status>
      {results.map((r) => (
        <div key={r.id}>
          <strong>
            {r.id === "cpu-socket" ? "CPU socket" : "Memory family"} ·{" "}
            <span data-result={r.status}>{labels[r.status]}</span>
          </strong>
          <p>{r.explanation}</p>
        </div>
      ))}
      <Button onClick={() => setParts({})}>Reset</Button>
      <p className="muted text-sm">
        For real parts, also verify firmware, qualified memory lists,
        clearances, power and connectors.
      </p>
    </LabLayout>
  );
}
