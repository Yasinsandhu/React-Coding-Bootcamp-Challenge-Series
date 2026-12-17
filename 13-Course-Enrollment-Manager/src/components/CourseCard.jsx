const CourseCard = ({ course, handleEnroll }) => {
  return (
    <div>
      <h3>{course.title}</h3>

      <p>Instructor: {course.instructor}</p>
      <p>Category: {course.category}</p>
      <p>Price: Rs. {course.price}</p>

      <button onClick={() => handleEnroll(course.id)}>
        {course.isEnrolled ? "Unenroll" : "Enroll"}
      </button>
    </div>
  );
};

export default CourseCard;
