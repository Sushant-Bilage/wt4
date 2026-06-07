import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const login = () => {

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

    if (username.trim() === "") {

      alert("Username cannot be empty");

    }
    else if (!passwordPattern.test(password)) {

      alert(
        "Password must contain at least 8 characters, one uppercase letter and one lowercase letter"
      );

    }
    else {

      navigate("/movies");

    }
  };

  return (
    <div className="login-container">

      <h1 className="login-title">
        Movie Search Login
      </h1>

      <input
        className="input-field"
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="input-field"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="login-btn"
        onClick={login}
      >
        Login
      </button>

    </div>
  );
}

export default Login;