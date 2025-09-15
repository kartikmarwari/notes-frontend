// src/pages/Login.jsx
import { useState } from "react";
import { apiPost } from "../api";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!username || !password) return alert("Enter username/password");
    const path = isRegister ? "/register" : "/login";
    const res = await apiPost(path, { username, password });
    if (res.success) {
      onLoginSuccess({ id: res.user_id, username: res.username });
    } else {
      alert(res.error || "Error");
      if (isRegister && res.user_id) onLoginSuccess({ id: res.user_id, username: res.username });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="p-8 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4">{isRegister ? "Register" : "Login"}</h2>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="mb-3 p-2 border w-full" />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="mb-3 p-2 border w-full" />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white">{isRegister ? "Register" : "Login"}</button>
        <div className="mt-3">
          <button type="button" onClick={() => setIsRegister(!isRegister)} className="text-sm underline">
            {isRegister ? "Already have an account? Login" : "New user? Register here"}
          </button>
        </div>
      </form>
    </div>
  );
}
