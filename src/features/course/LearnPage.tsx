import { CourseRail } from "../../components/navigation/CourseRail";
import { chapters } from "../../content/chapters";
import type { Lesson } from "../../content/types";
export function LearnPage({ lesson }: { lesson: Lesson }) {
  return (
    <div className="workspace">
      <CourseRail key={lesson.id} />
      <article className="min-w-0">
        <div className="kicker">
          {chapters[lesson.chapter]} · {lesson.estimatedMinutes} min
        </div>
        <h1 className="my-2">{lesson.title}</h1>
        <p className="muted mb-6">{lesson.summary}</p>
        <ol className="outline-list">
          {lesson.steps.map((step) => (
            <li key={step.id}>
              <h2>{step.title}</h2>
              <p>{step.explanation}</p>
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}
