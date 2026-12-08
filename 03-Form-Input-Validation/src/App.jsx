import { useState } from "react";
import "./App.css";

const App = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name === "") {
      setMessage("Name Required");
    } else if (name.length < 3) {
      setMessage("Name must be at least 3 characters");
    } else {
      setMessage("Success: Form submitted successfully!");
    }
  };

  return (
    <div className="app">
      <div className="form-card">
        <label className="form-label">Name: </label>
        <form onSubmit={handleSubmit} className="form">
          <input
            className="form-input"
            type="text"
            placeholder="Type you name here"
            onChange={handleChange}
          />
          <p className={message.startsWith("Success") ? "success" : "error"}>
            {message}{" "}
          </p>
          <button className="submit-btn" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
