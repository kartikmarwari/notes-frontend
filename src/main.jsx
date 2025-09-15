// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // optional if you use Tailwind; not required

createRoot(document.getElementById("root")).render(<App />);
