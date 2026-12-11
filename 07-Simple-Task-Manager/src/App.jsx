import { useState } from "react";
import "./App.css";
const App = () => {
  const [taskInput, setTaskInput] = useState("");

  const [tasks, setTasks] = useState([]);

  const handleClick = () => {
    if (!taskInput.trim()) return;
    setTasks((oldTasks) => [
      ...oldTasks,
      {
        id: Date.now(),
        text: taskInput,
      },
    ]);
    setTaskInput("");
  };

  const handleDelete = (idToRemove) => {
    setTasks((old) => old.filter((task) => task.id !== idToRemove));
  };

  return (
    <div className="app-container">
      <div>
        <div className="input-group">
          <input
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="Enter your task here"
            type="text"
          />

          <button onClick={handleClick}>Add</button>
        </div>
        <div>
          <h2>Tasks</h2>
        </div>

        <div>
          {tasks.length > 0 ? (
            <ul>
              {tasks.map((task) => (
                <li key={task.id}>
                  {task.text}{" "}
                  <button onClick={() => handleDelete(task.id)}>Delete</button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-message">No Task Added</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
