import { useNavigate, Link } from "react-router";
import "../auth.form.scss";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { loading, handleRegister } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await handleRegister({ username, email, password });
    if (success) {
      setUsername("");
      setEmail("");
      setPassword("");

      navigate("/")
    }
  };

  if(loading){
    return ( <main><h1>Loading...</h1></main> )
  }

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="button primary-button">
            Register
          </button>
        </form>

        <p>
          Already have an account ? <Link to={"/login"}>Login</Link>{" "}
        </p>
      </div>
    </main>
  );
}
