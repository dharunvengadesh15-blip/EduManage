
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      router.push("/login");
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
      fontFamily: "Arial"
    }}>
      <form onSubmit={handleRegister} style={{
        width: "320px",
        padding: "30px",
        background: "#1e293b",
        color: "white",
        borderRadius: "12px"
      }}>
        <h1 style={{ textAlign: "center" }}>EduManage</h1>
        <p style={{ textAlign: "center" }}>Create Student Account</p>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={inputStyle}
        />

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
          placeholder="Password (minimum 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
          style={inputStyle}
        />

        {error && <p style={{ color: "#f87171" }}>{error}</p>}

        <button type="submit" style={buttonStyle}>
          Register
        </button>

        <p style={{ textAlign: "center" }}>
          Already registered? <a href="/login" style={{ color: "#38bdf8" }}>
            Login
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
