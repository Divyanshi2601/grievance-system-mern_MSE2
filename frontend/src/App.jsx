import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [list, setList] = useState([]);

  const register = async () => {
    await axios.post(API + "/register", {
      name: "User",
      email,
      password,
    });
    alert("Registered");
  };

  const login = async () => {
    const res = await axios.post(API + "/login", {
      email,
      password,
    });
    setToken(res.data.token);
    alert("Logged in");
  };

  const add = async () => {
    await axios.post(
      API + "/grievances",
      { title, description: desc, category: "Academic" },
      { headers: { Authorization: token } }
    );
    alert("Grievance Added");
  };

  const load = async () => {
    const res = await axios.get(API + "/grievances", {
      headers: { Authorization: token },
    });
    setList(res.data);
  };

  return (
    <div className="container">
      <h1>🎓 Student Grievance System</h1>

      <div className="card">
        <h2>🔐 Authentication</h2>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="btn-group">
          <button onClick={register}>Register</button>
          <button onClick={login}>Login</button>
        </div>
      </div>

      <div className="card">
        <h2>📝 Submit Grievance</h2>
        <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
        <textarea
          placeholder="Description"
          onChange={(e) => setDesc(e.target.value)}
        />
        <button onClick={add}>Submit</button>
      </div>

      <div className="card">
        <h2>📋 All Grievances</h2>
        <button onClick={load}>Load Grievances</button>

        <div className="list">
          {list.map((g, i) => (
            <div className="item" key={i}>
              <h3>{g.title}</h3>
              <p>{g.description}</p>
              <span className={g.status === "Pending" ? "pending" : "resolved"}>
                {g.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}