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
    <svg
      role="img"
      aria-label={
        active.length
          ? "Active paths · " + active.join(", ")
          : "No fan paths enabled"
      }
      viewBox="0 0 960 600"
    >
      <Cooling
        front={active.includes("front-intake")}
        top={active.includes("top-exhaust")}
        rear={active.includes("rear-exhaust")}
        fins
        heat={false}
        reducedMotion={reducedMotion}
      />
    </svg>
  );
  return (
    <LabLayout
      title="Case airflow"
      notice="Conceptual airflow only — not a thermal or fluid simulation."
      diagram={diagram}
    >
      <h2>Case fans</h2>
      <p>Switch each fan on or off to trace the intended air paths.</p>
      {fans.map(({ key, name }) => (
        <Button
          key={key}
          aria-label={name}
          aria-pressed={state[key]}
          onClick={() =>
            setState((current) => ({ ...current, [key]: !current[key] }))
          }
          className="fan-toggle"
        >
          {name}
          <span>{state[key] ? "On" : "Off"}</span>
        </Button>
      ))}
      <p>Blue arrows show intake. Amber arrows show exhaust.</p>
      <Button onClick={() => setState(initialFans)}>Reset</Button>
    </LabLayout>
  );
}
