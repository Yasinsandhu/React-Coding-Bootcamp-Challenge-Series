import { useState } from "react";
import "./App.css";

const employeesList = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Frontend Developer",
    department: "Engineering",
    salary: 85000,
    isActive: true,
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "UI/UX Designer",
    department: "Design",
    salary: 75000,
    isActive: true,
  },
  {
    id: 3,
    name: "Usman Tariq",
    role: "Backend Developer",
    department: "Engineering",
    salary: 95000,
    isActive: false,
  },
  {
    id: 4,
    name: "Ayesha Malik",
    role: "Project Manager",
    department: "Management",
    salary: 110000,
    isActive: true,
  },
  {
    id: 5,
    name: "Bilal Ahmed",
    role: "QA Engineer",
    department: "Quality Assurance",
    salary: 65000,
    isActive: false,
  },
];

const App = () => {
  const [employees, setEmployees] = useState(employeesList);

  // States
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  // const [isOn, setOn] = useState(false);

  // Handle for name
  const handleName = (event) => {
    setName(event.target.value);
  };

  // Handle for Role
  const handleRole = (event) => {
    setRole(event.target.value);
  };

  // Handle for Department
  const handleDepartment = (event) => {
    setDepartment(event.target.value);
  };

  // Handle for Salary
  const handleSalary = (event) => {
    setSalary(event.target.value);
  };

  // Handle for Delete
  const handleDelete = (idToDelete) => {
    setEmployees((prevEmployee) =>
      prevEmployee.filter((employee) => employee.id !== idToDelete),
    );
  };

  // Handle for Edit
  const handleEdit = (idToEdit) => {
    setName(idToEdit.name);
    setRole(idToEdit.role);
    setDepartment(idToEdit.department);
    setSalary(String(idToEdit.salary));
    setEditId(idToEdit.id);
  };

  // Handle Submit
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !role.trim() || !department.trim() || !salary.trim()) {
      alert("Please fill all fields");
      return;
    }
    // Edit logic
    if (editId !== null) {
      const updatedEmployees = employees.map((employee) =>
        employee.id === editId
          ? {
              ...employee,
              name: name,
              role: role,
              department: department,
              salary: Number(salary),
            }
          : employee,
      );
      setEmployees(updatedEmployees);
      setEditId(null);
    } else {
      //Submit logic/Adding new
      setEmployees((prevEmployee) => [
        ...prevEmployee,
        {
          id: Date.now(),
          name: name,
          role: role,
          department: department,
          salary: Number(salary),
          isActive: true,
        },
      ]);
    }
    setName("");
    setRole("");
    setDepartment("");
    setSalary("");
  };

  // Search logic
  const searchedEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Filter by Categories
  const filteredEmployees = searchedEmployees.filter((employee) => {
    if (selectedCategory === "All") {
      return true;
    }
    return employee.department === selectedCategory;
  });

  // Active Employees
  const activeEmployees = employees.reduce(
    (count, employee) => (employee.isActive ? count + 1 : count),
    0,
  );

  // Handle Toggle
  const handleToggle = (idToToggle) => {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === idToToggle
          ? { ...employee, isActive: !employee.isActive }
          : employee,
      ),
    );
  };

  return (
    <div className="dashboard">
      {/* Main Heading/Title */}
      <span className="dashboard-header">
        <h1>Employee Management Dashboard</h1>
      </span>

      {/* Section About Total*/}
      <section className="stats-section">
        {/* Total Employees */}
        <span className="stat-card">
          {" "}
          <h5>Total Employees:</h5> <p>{employees.length}</p>
        </span>

        {/* Total Active Employees*/}
        <span className="stat-card">
          <h5>Active Employees</h5>
          <p>
            {activeEmployees
              ? `Active Employees are: ${activeEmployees}`
              : "None is Active"}
          </p>
        </span>
      </section>

      {/* Search and Filter Section */}
      <section className="toolbar">
        {/* Search Input */}
        <span>
          <input
            className="search-input"
            value={search}
            onChange={(event) => {
              setSearchTerm(event.target.value);
            }}
            type="text"
            placeholder="Search"
          />
        </span>

        {/* Drop down for Filter */}
        <span>
          <select
            className="filter-select"
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="All">All</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Management">Management</option>
            <option value="Quality Assurance">Quality Assurance</option>
          </select>
        </span>
      </section>

      <section className="form-section">
        {/* Sub Heading/Title */}
        <h3>{editId !== null ? "Update Employee" : "Add Employee"}</h3>

        {/* Form to add new employee */}
        <form
          className="employee-form"
          onSubmit={(event) => {
            handleSubmit(event);
          }}
          action=""
        >
          {/* Name */}
          <label htmlFor="">Name</label>
          <input
            className="form-input"
            value={name}
            onChange={(event) => {
              handleName(event);
            }}
            type="text"
            placeholder="Type here"
          />

          {/* Role */}
          <label htmlFor="">Role</label>
          <input
            className="form-input"
            value={role}
            onChange={(event) => {
              handleRole(event);
            }}
            type="text"
            placeholder="Type here"
          />

          {/* Designation */}
          <label htmlFor="">Department</label>
          <input
            className="form-input"
            value={department}
            onChange={(event) => {
              handleDepartment(event);
            }}
            type="text"
            placeholder="Type here"
          />

          {/* Salary */}
          <label htmlFor="">Salary</label>
          <input
            className="form-input"
            value={salary}
            onChange={(event) => {
              handleSalary(event);
            }}
            type="number"
            placeholder="Type here"
          />

          {/* Add Button */}
          <span className="form-button-wrapper">
            <button className="submit-btn" type="submit">
              {editId !== null ? "Update" : "Add Employee"}{" "}
            </button>
          </span>
        </form>
      </section>

      {/* Display Employeess  */}
      <div className="employees-section">
        <ul className="employee-list">
          {filteredEmployees.map((employee) => (
            <li className="employee-row" key={employee.id}>
              <span className="employee-indicator">
                {employee.isActive ? "🟢" : "🔴"}
              </span>
              <p className="employee-name">{employee.name}</p>
              <p className="employee-role">{employee.role}</p>
              <p className="employee-department">
                Department: {employee.department}
              </p>
              <p className="employee-salary">
                Salary: {Number(employee.salary)}
              </p>
              <p className="employee-status">
                Status: {employee.isActive === true ? "Active" : "Not Active"}
              </p>

              {/* Edit Button */}
              <button className="edit-btn" onClick={() => handleEdit(employee)}>
                Edit
              </button>

              {/* Delete Button */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(employee.id)}
              >
                Delete
              </button>

              {/* Toggle Status */}
              <label className="switch">
                <input
                  checked={employee.isActive}
                  onClick={() => handleToggle(employee.id)}
                  type="checkbox"
                  id="myToggle"
                />
                <span className="slider"></span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default App;
