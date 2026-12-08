import { useState } from "react";

const App = () => {
  const [password, setPassword] = useState("");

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
    <div>
      <label>Password</label>
      <input
        onChange={handleChange}
        placeholder="Type Password"
        type="password"
      />
      <div>
        {password.length === 0 ? null : isStrong ? (
          <p style={{ color: "green" }}>Strong password</p>
        ) : isMedium ? (
          <p style={{ color: "orange" }}>Medium password</p>
        ) : (
          <p style={{ color: "red" }}>Weak password</p>
        )}
      </div>
    </div>
  );
};

export default App;
