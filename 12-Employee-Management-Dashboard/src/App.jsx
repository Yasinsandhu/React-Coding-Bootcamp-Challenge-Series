import { use, useState } from "react";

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
              salary: salary,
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
          salary: salary,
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
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* Main Heading/Title */}
      <span>
        <h1>Employee Management Dashboard</h1>
      </span>

      {/* Search Input */}
      <span>
        <input
          value={search}
          onChange={(event) => {
            setSearchTerm(event.target.value);
          }}
          type="text"
          placeholder="Search"
        />
      </span>

      <section>
        {/* Sub Heading/Title */}
        <h3>Add Employee</h3>

        {/* Form to add new employee */}
        <form
          onSubmit={(event) => {
            handleSubmit(event);
          }}
          action=""
        >
          {/* Name */}
          <label htmlFor="">Name</label>
          <input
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
            value={salary}
            onChange={(event) => {
              handleSalary(event);
            }}
            type="number"
            placeholder="Type here"
          />

          {/* Add Button */}
          <span>
            <button type="submit">
              {editId !== null ? "Update" : "Add Employee"}{" "}
            </button>
          </span>
        </form>
      </section>

      <div>
        <ul>
          {filteredEmployees.map((employee) => (
            <li key={employee.id}>
              <p>{employee.name}</p>
              <p>{employee.role}</p>
              <p>Department: {employee.department}</p>
              <p>Salary: {employee.salary}</p>
              <p>
                Status: {employee.isActive === true ? "Active" : "Not Active"}
              </p>
              {/* Edit Button */}
              <button onClick={() => handleEdit(employee)}>Edit</button>

              {/* Delete Button */}
              <button onClick={() => handleDelete(employee.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default App;
