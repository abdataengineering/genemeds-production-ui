
import { useState } from "react";
import { ENDPOINTS } from "../config/api";
import { apiRequest } from "../lib/apiClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await apiRequest(ENDPOINTS.auth.hcpLogin, "POST", { email, password });
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("role", "HCP");
      window.location.href = "/dashboard";
    } catch (e:any) {
      alert(e.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-2">
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
