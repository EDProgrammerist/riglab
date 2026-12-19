import type { Lesson, LessonStep } from "../../content/types";
export function LessonNotebook({
  step,
  takeaways,
  sources,
}: { step: LessonStep } & Pick<Lesson, "sources" | "takeaways">) {
  return (
    <div className="notebook">
      <div>
        <h2>{step.title}</h2>
        <p>{step.explanation}</p>
      </div>
      <div>
        <h3 className="kicker">Key takeaway</h3>
        {takeaways.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <details>
          <summary>Sources</summary>
          {sources.map((source) => (
            <a className="block" key={source.url} href={source.url}>
              {source.title}
            </a>
          ))}
        </details>
      </div>
    </div>
  );
}
