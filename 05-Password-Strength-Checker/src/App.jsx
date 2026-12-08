import { useState } from "react";
import "./App.css";

const App = () => {
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleToggle = () => {
    isPasswordVisible !== true
      ? setIsPasswordVisible(true)
      : setIsPasswordVisible(false);
  };

  const handleChange = (event) => {
    setPassword(event.target.value);
  };

  const isStrong =
    password.length >= 8 &&
    /[A-Z]/.test(password) && // has uppercase
    /[a-z]/.test(password) && // has lowercase
    /[0-9]/.test(password); // has number

  const isMedium = password.length >= 8;

  return (
    <div className="app">
      <div className="password-card">
        {" "}
        <label>Password</label>
        <input
          className="password-input"
          onChange={handleChange}
          placeholder="Type Password"
          type={isPasswordVisible ? "text" : "password"}
        />
        <div>
          {password.length === 0 ? null : isStrong ? (
            <p style={{ color: "green" }} className="strong">
              Strong password
            </p>
          ) : isMedium ? (
            <p style={{ color: "orange" }} className="medium">
              Medium password
            </p>
          ) : (
            <p style={{ color: "red" }} className="weak">
              Weak password
            </p>
          )}
        </div>
        <div>
          <button onClick={handleToggle}>
            {isPasswordVisible && password.length >= 1
              ? "Hide Password"
              : "Show Password"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
