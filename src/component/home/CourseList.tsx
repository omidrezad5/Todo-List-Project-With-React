import type { ReactNode } from "react";

interface CourseListProps {
  children: ReactNode;
}

export default function CourseList({ children }: CourseListProps) {
  return (
    <div>
      <h2>Course Lists:</h2>
      {children}
    </div>
  );
}
