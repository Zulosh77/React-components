import Hello from './Hello';
import CourseInfo from './CourseInfo';
import CourseDetails from './CourseDetails';
import StudentCard from './StudentCard';
import StudentList from './StudentList';
import StudentFilter from './StudentFilter';
import PrimaryButton from './PrimaryButton';
import TodoApp from './TodoApp/TodoApp';
import Counter from './Counter';
import LivePreview from './LivePreview';
import Layout from './Layout';
import Menu from './Menu';
import Card from './Card';
import './App.css';

function App() {
  const students = [
    { id: 1, name: "Zulhijja", group: "SE-101", track: "Front-end" },
    { id: 2, name: "Fariza", group: "SE-102", track: "Back-end" },
    { id: 3, name: "Omina", group: "SE-103", track: "DevOps" },
  ];

  return (
    <Layout>
      {/* Navigation Menu */}
      <Menu />

      {/* Greeting */}
      <section>
        <Hello />
      </section>

      {/* Course Info Section */}
      <section>
        <CourseInfo />
        <CourseDetails />
      </section>

      {/* Live Input Preview */}
      <section>
        <LivePreview />
      </section>

      {/* Todo List */}
      <section>
        <TodoApp />
      </section>

      {/* Counter */}
      <section>
        <Counter />
      </section>

      {/* Highlighted Student */}
      <section>
        <Card>
          <StudentCard name="Zulhijja" group="SE-101" track="Front-end" />
        </Card>
      </section>

      {/* All Students List */}
      <section className="student-section">
        <StudentList students={students} />
      </section>

      {/* Filter Students */}
      <section className="student-section">
        <StudentFilter students={students} />
      </section>

      {/* Action Buttons */}
      <section className="buttons-container">
        <PrimaryButton label="Login" />
        <PrimaryButton label="Register" />
        <PrimaryButton label="Submit" />
      </section>
    </Layout>
  );
}

export default App;

