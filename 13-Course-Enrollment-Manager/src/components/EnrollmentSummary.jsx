const EnrollmentSummary = ({ totalCourses, totalEnrolledCourses }) => {
  return (
    <div>
      <h2>Enrollment Summary</h2>

      <p>Total Courses: {totalCourses}</p>

      <p>Enrolled Courses: {totalEnrolledCourses}</p>
    </div>
  );
};

export default EnrollmentSummary;
