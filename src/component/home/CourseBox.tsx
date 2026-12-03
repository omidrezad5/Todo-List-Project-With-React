import type { Course } from "../../types/course";

interface CourseBoxProps {
  course: Course;
}

export default function CourseBox({ course }: CourseBoxProps) {
  return (
    <div>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
    </div>
  );
}
