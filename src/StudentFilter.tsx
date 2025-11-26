import { useState } from "react";
import StudentCard from "./StudentCard";

// Define a TypeScript type for a student
interface Student {
  id: number;
  name: string;
  group: string;
  track: string;
}

interface StudentFilterProps {
  students: Student[];
}

function StudentFilter({ students }: StudentFilterProps) {
  const [showOnlyGroup, setShowOnlyGroup] = useState<string>("all");

  const filteredStudents =
    showOnlyGroup === "all"
      ? students
      : students.filter((s) => s.group === showOnlyGroup);

  return (
    <div>
      <h2>Filter Students</h2>

      <button onClick={() => setShowOnlyGroup("all")}>All</button>
      <button onClick={() => setShowOnlyGroup("SE-101")}>SE-101</button>
      <button onClick={() => setShowOnlyGroup("SE-102")}>SE-102</button>
      <button onClick={() => setShowOnlyGroup("SE-103")}>SE-103</button>

      <div>
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            group={student.group}
            track={student.track}  // ← now TypeScript knows the type
          />
        ))}
      </div>
    </div>
  );
}

export default StudentFilter;

