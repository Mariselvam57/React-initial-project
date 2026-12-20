import React, { useState } from "react";
import { Button, Input, message } from "antd";
import "../Styles/styles.css";
import { useNavigate } from "react-router-dom";

export default function AntDesign() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const crt_userName = "Mariselvam";
  const crt_password = "1234567890";

  function handleLogin() {
    if (username === crt_userName && password === crt_password) {
      localStorage.setItem("userData", JSON.stringify({ username }));
      message.success("Login successfully");
      navigate("/about");
    } else {
      message.error("Invalid Username or Password");
    }
  }

  return (
    <>
      <h1>AntDesign</h1>
      <div className="wrapper">
        <div className="ctr">
          <div className="inputbox">
            <p>User Name:</p>
            <Input
              placeholder="Enter Username"
              className="antinput"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="inputbox">
            <p>Password:</p>
            <Input.Password
              placeholder="input password"
              className="antinput"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onPressEnter={handleLogin}
            />
          </div>
          <Button type="primary" className="btn" onClick={handleLogin}>
            Login
          </Button>
        </div>
      </div>
    </>
  );
}
