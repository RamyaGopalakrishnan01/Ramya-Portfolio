import React from "react";

export default function Resume() {
  return (
    <section style={styles.container}>
      <h1 style={styles.title}>My Resume</h1>

      <p style={styles.text}>
        Click below to view or download my resume.
      </p>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.button}
      >
        View Resume
      </a>
    </section>
  );
}

const styles = {
  container: {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  text: {
    marginBottom: "20px",
    opacity: 0.8,
  },
  button: {
    padding: "12px 28px",
    borderRadius: "30px",
    background: "#38bdf8",
    color: "#000",
    textDecoration: "none",
    fontWeight: "600",
    transition: "0.3s",
  },
};
