import React from "react";
import { createRoot } from "react-dom/client";
import NoteApp from "./components/NoteApp";
import "./css/style.css";

const root = createRoot(document.getElementById('root'));
root.render(<NoteApp />);