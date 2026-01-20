"use client";

import { useState } from "react";

export default function Page() {
  const [message, setMessage] = useState("Hello, World!");
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "#09090b",
        color: "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "32px"
      }}
    >
      {/* Glassmorphism Card */}
      <div
        style={{
          backgroundColor: "rgba(24, 24, 27, 0.5)",
          backdropFilter: "blur(12px)",
          border: "1px solid #27272a",
          borderRadius: "24px",
          padding: "48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          maxWidth: "400px",
          width: "100%"
        }}
      >
        {/* Gradient Heading */}
        <h1
          style={{
            fontSize: "36px",
            fontWeight: 700,
            background: "linear-gradient(to right, #ffffff, #a1a1aa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: 0
          }}
        >
          {message}
        </h1>

        {/* Beschreibung */}
        <p
          style={{
            fontSize: "16px",
            color: "#71717a",
            textAlign: "center",
            margin: 0,
            lineHeight: 1.6
          }}
        >
          Willkommen zu deiner ersten React-App!
        </p>

        {/* Primary Button mit Hover-Effekt */}
        <button
          onClick={() => setMessage(message === "Hello, World!" ? "Hello, User! 👋" : "Hello, World!")}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            padding: "14px 28px",
            background: isHovered 
              ? "linear-gradient(to right, #3b82f6, #2563eb)" 
              : "linear-gradient(to right, #2563eb, #3b82f6)",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            fontWeight: 600,
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: isHovered 
              ? "0 20px 40px -12px rgba(59, 130, 246, 0.5)" 
              : "0 10px 30px -12px rgba(59, 130, 246, 0.35)",
            transform: isHovered ? "scale(1.02)" : "scale(1)",
            transition: "all 0.2s ease-out"
          }}
        >
          Nachricht wechseln
        </button>
      </div>

      {/* Footer Badge */}
      <span
        style={{
          padding: "8px 16px",
          fontSize: "12px",
          fontWeight: 500,
          backgroundColor: "rgba(39, 39, 42, 0.5)",
          color: "#a1a1aa",
          border: "1px solid #3f3f46",
          borderRadius: "9999px"
        }}
      >
        Built with React ⚡
      </span>
    </div>
  );
}