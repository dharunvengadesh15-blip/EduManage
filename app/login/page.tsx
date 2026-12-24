
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("edumanageUser", JSON.stringify(data.user));
      router.push("/");
    } catch {
      setError("Unable to connect to server");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#0f172a",
      color: "white",
      fontFamily: "Arial" 
    }}>
      <form onSubmit={handleLogin} style={{
        width: "320px",
        padding: "30px",
        background: "#1e293b",
        borderRadius: "12px"
      }}>
        <h1 style={{ textAlign: "center" }}>EduManage</h1>
        <p style={{ textAlign: "center", color: "#94a3b8" }}>
          Login to your account
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        {error && <p style={{ color: "#f87171" }}>{error}</p>}

        <button type="submit" style={buttonStyle}>
          Login
        </button>

        <p style={{ textAlign: "center" }}>
          New user? <a href="/register" style={{ color: "#38bdf8" }}>
            Register
          </a>
        </p>
      </form>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  boxSizing: "border-box" as const,
  borderRadius: "6px",
  border: "1px solid #475569",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
