import { useState } from "react";

// Courses Data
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
  {
    id: 4,
    title: "Node.js & Express Backend Mastery",
    instructor: "Zainab Raza",
    category: "Backend",
    price: 5000,
    isEnrolled: true,
  },
  {
    id: 5,
    title: "Python Programming Basics",
    instructor: "Bilal Hassan",
    category: "Programming",
    price: 2500,
    isEnrolled: false,
  },
];

const App = () => {
  //  States
  const [courses, setCourses] = useState(coursesData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  //Handle Enroll
  const handleEnroll = (idToEnroll) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === idToEnroll
          ? { ...course, isEnrolled: !course.isEnrolled }
          : course,
      ),
    );
  };

  // Total Enrolled Courses
  const totalEnrolledCourses = courses.filter(
    (course) => course.isEnrolled === true,
  ).length;

  // Search
  const searchedCourse = courses.filter((prevCourse) =>
    prevCourse.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Category selector/filter
  const filteredCourse = searchedCourse.filter((course) => {
    if (selectedCategory === "All") {
      return true;
    }
    return course.category === selectedCategory;
  });

  const myEnrolledCourses = courses.filter((course) => course.isEnrolled);

  return (
    <div>
      {/* Main Heading */}
      <span>
        <h2>Course Manager</h2>
      </span>

      {/* Total Section */}
      <section>
        {/* Total Enroll Count */}
        <div>
          <h4>Enrolled Courses</h4>
          <h3>{totalEnrolledCourses}</h3>
        </div>

        {/* Total Courses */}
        <div>
          <h4>Total Courses</h4>
          <h3>{courses.length}</h3>
        </div>
      </section>

      {/* Search Section */}
      <section>
        {/* Search Input */}
        <div>
          <label htmlFor="course-search">Search</label>
          <input
            id="course-search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search"
            type="text"
          />
        </div>
      </section>

      {/* Category Section */}
      <section>
        {/* filter / selector */}
        <div>
          <select
            onChange={(event) => setSelectedCategory(event.target.value)}
            value={selectedCategory}
            name="category"
            id="category-filter"
          >
            <option value="All">All</option>
            <option value="Web Development">Web Development</option>
            <option value="Frontend">Frontend</option>
            <option value="Design">Design</option>
            <option value="Backend">Backend</option>
            <option value="Programming">Programming</option>
          </select>
        </div>
      </section>

      {/* My Enrolled Courses Section */}
      <section>
        <div>
          <h3>My Enrolled Courses</h3>

          {/* Display enrolled course if exists */}
          {myEnrolledCourses.length <= 0 ? (
            "You haven't enrolled in any course yet."
          ) : (
            <ul>
              {myEnrolledCourses.map((enrolledCourse) => (
                <li key={enrolledCourse.id}>
                  <p>{enrolledCourse.title}</p>
                  <p>{enrolledCourse.instructor}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Display Section */}
      <section>
        {/* Heading */}
        <h3>All Courses</h3>

        
        {filteredCourse.length <= 0 ? (
          "No courses found!"
        ) : (
          <ul>
            {filteredCourse.map((course) => (
              <li key={course.id}>
                <p>{course.title}</p>
                <p>Instructor: {course.instructor}</p>
                <p>Category: {course.category}</p>
                <p>Price: {course.price}</p>

                {/* Enroll Button */}
                <button onClick={() => handleEnroll(course.id)}>
                  {course.isEnrolled ? "Unenroll" : "Enroll"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
export default App;
