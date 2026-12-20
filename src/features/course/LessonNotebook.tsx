import type { ReactNode } from "react";
import { Icon } from "../../components/ui/Icon";
import type { Lesson } from "../../content/types";
import { CompletionAction } from "./CompletionAction";
export function LessonNotebook({
  lesson,
  index,
  children,
}: {
  lesson: Lesson;
  index: number;
  children: ReactNode;
}) {
  const step = lesson.steps[index];
  const last = index === lesson.steps.length - 1;
  return (
    <aside className="notes">
      <div className="paper notebook">
        <div className="row">
          <h3>
            Step {index + 1} / {lesson.steps.length}
          </h3>
          <b className="tag">
            {last ? "Review" : index ? "Explore" : "Overview"}
          </b>
        </div>
        <h2 key={step.id}>{step.title}</h2>
        <p key={step.id + "-explanation"}>{step.explanation}</p>
        <p className="diagram-text">{step.diagramDescription}</p>
        <div className="idea">
          <Icon name="bulb" />
          <div>
            <h3>Key idea</h3>
            {lesson.takeaways.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
        {last && <CompletionAction id={lesson.id} />}
        {children}
      </div>
      <div className="paper objectives">
        <h3>What you’ll learn</h3>
        <ul>
          {lesson.steps.slice(1, -1).map((s, i) => (
            <li key={s.id} aria-current={index === i + 1 ? "step" : undefined}>
              {s.title}
            </li>
          ))}
        </ul>
        <details>
          <summary>Sources</summary>
          {lesson.sources.map((s) => (
            <a className="block" key={s.url} href={s.url}>
              {s.title}
            </a>
          ))}
        </details>
      </div>
    </aside>
  );
}
