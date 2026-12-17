import { useState } from "react";
import CourseList from "./components/CourseList";
import EnrollmentSummary from "./components/EnrollmentSummary";

const coursesData = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    instructor: "Ali Khan",
    category: "Web Development",
    price: 4500,
    isEnrolled: true,
  },
  {
    id: 2,
    title: "React JS for Beginners",
    instructor: "Sara Ahmed",
    category: "Frontend",
    price: 3500,
    isEnrolled: false,
  },
  {
    id: 3,
    title: "UI/UX Design Essentials",
    instructor: "Usman Tariq",
    category: "Design",
    price: 3000,
    isEnrolled: false,
  },
];

const App = () => {
  const [courses, setCourses] = useState(coursesData);

  // Course enroll / unenroll karne ka function
  const handleEnroll = (idToEnroll) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === idToEnroll
          ? { ...course, isEnrolled: !course.isEnrolled }
          : course,
      ),
    );
  };

  const totalCourses = courses.length;

  const totalEnrolledCourses = courses.filter(
    (course) => course.isEnrolled,
  ).length;

  return (
    <div>
      <h1>Course Enrollment Manager</h1>
      <EnrollmentSummary
        totalCourses={totalCourses}
        totalEnrolledCourses={totalEnrolledCourses}
      />
      <CourseList courses={courses} handleEnroll={handleEnroll} />
    </div>
  );
};

export default App;
