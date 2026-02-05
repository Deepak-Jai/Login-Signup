import React, { useState } from "react";
import "./LoginSignup.css";
import user_icon from "../Assets/person.png";
import password_icon from "../Assets/password.png";
import email_icon from "../Assets/email.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign up");

  // NEW: form state
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  // NEW: handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // NEW: submit function
  const handleSubmit = () => {
    console.log(action, formData);

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    alert(`${action} successful`);
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action === "Sign up" && (
          <div className="input">
            <img src={user_icon} alt="" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
            />
          </div>
        )}

        <div className="input">
          <img src={email_icon} alt="" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
        </div>

        <div className="input">
          <img src={password_icon} alt="" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
        </div>
      </div>

      <div
        className="forgot-password"
        onClick={() => alert("Forgot password clicked")}
      >
        Forgot Password? <span>Click Here</span>
      </div>

      <div className="submit-container">
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign up")}
        >
          Sign up
        </div>

        <div
          className={action === "Sign up" ? "submit gray" : "submit"}
          onClick={() => setAction("Login")}
        >
          Login
        </div>

        {/* NEW submit button */}
        <button className="submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default LoginSignup;
