import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Button } from "../../../components/ui/Button";
import { Cooling } from "../../../visuals/primitives/Cooling";
import { LabLayout } from "../LabLayout";
import { fans, getActiveFlows, initialFans } from "./airflowModel";
export default function AirflowLab() {
  const [state, setState] = useState(initialFans);
  const active = getActiveFlows(state);
  const reducedMotion = useReducedMotion() ?? false;
  const diagram = (
    <Cooling
      front={active.includes("front-intake")}
      top={active.includes("top-exhaust")}
      rear={active.includes("rear-exhaust")}
      fins
      heat={false}
      reducedMotion={reducedMotion}
    />
  );
  return (
    <LabLayout
      title="Case airflow"
      notice="Conceptual airflow only — not a thermal or fluid simulation."
      diagramLabel={
        active.length
          ? "Active paths · " + active.join(", ")
          : "No fan paths enabled"
      }
      diagram={diagram}
    >
      <h2>Case fans</h2>
      <p>Switch each fan on or off to trace the intended air paths.</p>
      <div className="fan-switches">
        {fans.map(({ key, name }) => (
          <Button
            key={key}
            aria-pressed={state[key]}
            onClick={() =>
              setState((current) => ({ ...current, [key]: !current[key] }))
            }
            className="fan-toggle"
          >
            {name} <span>{state[key] ? "On" : "Off"}</span>
          </Button>
        ))}
      </div>
      <p>Blue arrows show intake. Amber arrows show exhaust.</p>
      <Button onClick={() => setState(initialFans)}>Reset</Button>
    </LabLayout>
  );
}
