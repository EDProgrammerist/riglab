import { Link } from "react-router";
import { getNextLesson } from "../../content";
import { useProgress } from "../../stores/progressStore";
import { Button } from "../../components/ui/Button";
export function CompletionAction({ id }: { id: string }) {
  const { data, markComplete } = useProgress();
  const next = getNextLesson(id);
  return (
    <div className="flex flex-wrap gap-4 items-center">
      {data.completedLessonIds.includes(id) ? (
        <strong>✓ Lesson complete</strong>
      ) : (
        <Button className="primary" onClick={() => markComplete(id)}>
          Mark complete
        </Button>
      )}
      {next && (
        <Link to={"/learn/" + next.id} onClick={() => window.scrollTo(0, 0)}>
          Next lesson · {next.title} →
        </Link>
      )}
    </div>
  );
}
