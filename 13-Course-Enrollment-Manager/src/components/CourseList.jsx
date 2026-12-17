import CourseCard from "./CourseCard";

const CourseList = ({ courses, handleEnroll }) => {
  return (
    <div>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          handleEnroll={handleEnroll}
        />
      ))}
    </div>
  );
};

export default CourseList;
