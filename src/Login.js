import React, { useState } from "react";

export default function Login({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStep, setForgotStep] = useState(1); // 1: enter email, 2: enter new password
  const [resetCode, setResetCode] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      onLogin(found);
    } else {
      setError("Invalid email or password");
    }
  };

  // Step 1: user enters their email, we "send" a demo reset code
  const handleSendResetCode = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find((u) => u.email === forgotEmail);
    if (!found) {
      setForgotMessage("No account found with this email.");
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setResetCode(code);
    setForgotMessage(`Demo mode: Your reset code is ${code} (in a real app this would be emailed to you)`);
    setForgotStep(2);
  };

  // Step 2: verify code and set new password
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (enteredCode !== resetCode) {
      setForgotMessage("Incorrect code. Please try again.");
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      setForgotMessage("Password must be at least 4 characters.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const updated = users.map((u) =>
      u.email === forgotEmail ? { ...u, password: newPassword } : u
    );
    localStorage.setItem("users", JSON.stringify(updated));
    setForgotMessage("Password reset successful! You can now log in.");
    setTimeout(() => {
      setShowForgot(false);
      setForgotStep(1);
      setForgotEmail("");
      setEnteredCode("");
      setNewPassword("");
      setForgotMessage("");
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🤖 HealthBot Login</h2>

        {!showForgot ? (
          <form onSubmit={handleLogin}>
            <input
              style={styles.input}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p style={styles.error}>{error}</p>}
            <button style={styles.button} type="submit">
              Login
            </button>
            <p style={styles.link} onClick={() => setShowForgot(true)}>
              Forgot Password?
            </p>
            <p style={styles.switchText}>
              Don't have an account?{" "}
              <span style={styles.link} onClick={onGoRegister}>
                Register
              </span>
            </p>
          </form>
        ) : (
          <div>
            <h3 style={{ marginTop: 0 }}>🔑 Reset Password</h3>
            {forgotStep === 1 ? (
              <form onSubmit={handleSendResetCode}>
                <input
                  style={styles.input}
                  type="email"
                  placeholder="Enter your registered email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
                {forgotMessage && <p style={styles.info}>{forgotMessage}</p>}
                <button style={styles.button} type="submit">
                  Send Reset Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword}>
                {forgotMessage && <p style={styles.info}>{forgotMessage}</p>}
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Enter reset code"
                  value={enteredCode}
                  onChange={(e) => setEnteredCode(e.target.value)}
                  required
                />
                <input
                  style={styles.input}
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <button style={styles.button} type="submit">
                  Reset Password
                </button>
              </form>
            )}
            <p
              style={styles.link}
              onClick={() => {
                setShowForgot(false);
                setForgotStep(1);
                setForgotMessage("");
              }}
            >
              ← Back to Login
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #2196f3, #21cbf3)",
    fontFamily: "Segoe UI, Arial, sans-serif",
  },
  card: {
    background: "#fff",
    padding: 32,
    borderRadius: 16,
    width: 340,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: { textAlign: "center", marginBottom: 24 },
  input: {
    width: "100%",
    padding: 12,
    margin: "8px 0",
    borderRadius: 8,
    border: "1px solid #ccc",
    boxSizing: "border-box",
    fontSize: 14,
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#2196f3",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
  },
  error: { color: "#d9362e", fontSize: 13, margin: "4px 0" },
  info: { color: "#1f7a3d", fontSize: 13, margin: "4px 0", background: "#eafaf1", padding: 8, borderRadius: 6 },
  link: { color: "#2196f3", textAlign: "center", marginTop: 14, cursor: "pointer", fontSize: 14 },
  switchText: { textAlign: "center", fontSize: 14, marginTop: 6 },
};
