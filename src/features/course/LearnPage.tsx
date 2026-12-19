import { LessonPlayer } from "../player/LessonPlayer";
import { CourseRail } from "../../components/navigation/CourseRail";
import type { Lesson } from "../../content/types";
export function LearnPage({ lesson }: { lesson: Lesson }) {
  return (
    <div className="workspace">
      <aside className="desktop">
        <CourseRail key={lesson.id} />
      </aside>
      <LessonPlayer key={lesson.id} lesson={lesson} />
    </div>
  );
}
