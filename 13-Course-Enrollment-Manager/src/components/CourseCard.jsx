const CourseCard = ({ course, handleEnroll }) => {
  return (
    <div>
      <p>{course.title}</p>
      <p>{course.instructor}</p>
      <p>{course.category}</p>
      <p>{course.price}</p>

      <button onClick={() => handleEnroll(course.id)}>
        {course.isEnrolled ? "Unenroll" : "Enroll"}
      </button>
    </div>
  );
};
export default CourseCard;
