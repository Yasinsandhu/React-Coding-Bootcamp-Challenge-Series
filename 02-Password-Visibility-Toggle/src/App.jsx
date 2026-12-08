import { useState } from "react";
import "./App.css";

const App = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleToggle = () => {
    return isPasswordVisible !== true
      ? setIsPasswordVisible(true)
      : setIsPasswordVisible(false);
  };

  return (
    <div className="app">
      <div className="password-card">
        <div>
          {" "}
          {/* Heading Div */}
          <h1>Password Visibility Toggle</h1>
        </div>

        <div>
          {" "}
          {/*Input field div*/}
          <input
            className="password-input"
            type={isPasswordVisible ? "text" : "password"}
            name=""
            id=""
          />
        </div>

        <div>
          {" "}
          {/*Show button div*/}
          <button onClick={handleToggle} className="toggle-btn">
            {isPasswordVisible ? "Hide" : "Show"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
