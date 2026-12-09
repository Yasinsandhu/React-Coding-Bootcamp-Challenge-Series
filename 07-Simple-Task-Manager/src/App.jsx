import { useState } from "react";

const App = () => {
  const [taskInput, setTaskInput] = useState("");

  const [tasks, setTasks] = useState([]);

  const handleClick = () => {
    if (!taskInput.trim()) return;
    setTasks((oldTasks) => [...oldTasks, taskInput]);
    setTaskInput("");
  };
  return (
    <div>
      <div>
        <div>
          <input
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Enter your task here"
            type="text"
          />
        </div>

        <div>
          <button onClick={handleClick}>Add</button>
        </div>

        <div>
          <h1>Tasks</h1>
        </div>

        <div>
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
