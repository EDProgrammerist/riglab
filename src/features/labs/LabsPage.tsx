import { Link } from "react-router";
export default function LabsPage() {
  return (
    <section className="labs">
      <div className="kicker">RigLab / Practice</div>
      <h1>Hardware labs</h1>
      <Link className="lab-link" to="/labs/compatibility">
        <h2>Component compatibility →</h2>
        <p>Compare CPU sockets and memory families with fictional parts.</p>
      </Link>
      <Link className="lab-link" to="/labs/airflow">
        <h2>Case airflow →</h2>
        <p>
          Trace air through a case by switching intake and exhaust fans on or
          off.
        </p>
      </Link>
    </section>
  );
}
