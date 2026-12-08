import { useState } from "react";
import "./App.css";

const App = () => {
  const MAX_LENGTH = 100;
  const WARNING_LIMIT = 90;
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="app">
      <div className="counter-card">
        <div>
          <h1>Live Character Counter</h1>
        </div>
        <p>Maximum Limit: {MAX_LENGTH} Characters</p>
        <div>
          <textarea
            maxLength={MAX_LENGTH}
            onChange={handleChange}
            name=""
            id=""
          ></textarea>
        </div>
        <div className="counter-info">
          <p>Typed Characters: {text.length}</p>
          <p className="warning">
            {text.length >= WARNING_LIMIT ? (
              <span style={{ color: "red" }}>
                {" "}
                Warning: You are reaching the character limit!:{" "}
                {MAX_LENGTH - text.length}
              </span>
            ) : (
              <span className="remaining">
                Remaining Characters: {MAX_LENGTH - text.length}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
