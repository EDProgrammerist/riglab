import { Link, Navigate, Route, Routes, useParams } from "react-router";
import { getLesson } from "../content";
import { LearnPage } from "../features/course/LearnPage";
function NotFound() {
  return (
    <section className="intro">
      <span className="kicker">404</span>
      <h1>Page not found</h1>
      <p>This address doesn’t match a lesson or lab.</p>
      <Link to="/">Return to course</Link>
    </section>
  );
}
function LessonRoute() {
  const { lessonId } = useParams();
  const lesson = lessonId && getLesson(lessonId);
  return lesson ? <LearnPage lesson={lesson} /> : <NotFound />;
}
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/learn/pc-anatomy" replace />} />
      <Route path="/learn/:lessonId" element={<LessonRoute />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
