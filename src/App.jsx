import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Real-time Name Display</h2>

        <label style={styles.label}>Your Name</label>
        <input
          type="text"
          maxLength={40}
          placeholder="Type your name here..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <div style={styles.charCount}>{name.length} / 40</div>

        <div style={styles.displayArea}>
          {name.trim() ? (
            <p style={styles.greeting}>Hello, {name}! 👋</p>
          ) : (
            <p style={styles.placeholder}>Your name will appear here</p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f4f4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif",
  },
  card: {
    background: "#fff",
    padding: "2.5rem 2rem",
    borderRadius: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "460px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "1.5rem",
    color: "#111",
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: "#888",
    marginBottom: "8px",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    fontWeight: "500",
  },
  input: {
    width: "100%",
    fontSize: "18px",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1.5px solid #ddd",
    outline: "none",
    boxSizing: "border-box",
    color: "#111",
    transition: "border-color 0.2s",
  },
  charCount: {
    fontSize: "12px",
    color: "#aaa",
    textAlign: "right",
    marginTop: "6px",
  },
  displayArea: {
    marginTop: "2rem",
    minHeight: "72px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    border: "1px solid #eee",
    background: "#fafafa",
    padding: "1rem 1.25rem",
  },
  greeting: {
    fontSize: "22px",
    fontWeight: "500",
    color: "#534AB7",
    textAlign: "center",
    margin: 0,
  },
  placeholder: {
    fontSize: "14px",
    color: "#bbb",
    margin: 0,
  },
};