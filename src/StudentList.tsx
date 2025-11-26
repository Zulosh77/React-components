import StudentCard from "./StudentCard";
import Card from "./Card";

// Define the type of a student
type Student = {
  id: number;
  name: string;
  group: string;
  track: string;
};

// Type the props
type StudentListProps = {
  students: Student[];
};

function StudentList({ students }: StudentListProps) {
  return (
    <div>
      <h2>All Students</h2>
      {students.map((student) => (
        <Card key={student.id}>
          <StudentCard
            name={student.name}
            group={student.group}
            track={student.track}
          />
        </Card>
      ))}
    </div>
  );
}

export default StudentList;

