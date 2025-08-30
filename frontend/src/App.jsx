import React, { useState, useEffect } from "react";
import Canvas from "./components/Canvas";
import "./App.css"; // import app-wide styles

export default function App() {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("project");
    if (saved) setElements(JSON.parse(saved));
  }, []);

  const addText = () => {
    setElements(prev => [
      ...prev,
      { id: Date.now(), type: "text", text: "New Text", x: 50, y: 50 }
    ]);
  };

  const addButton = () => {
    setElements(prev => [
      ...prev,
      { id: Date.now(), type: "button", x: 100, y: 100 }
    ]);
  };

  const addImage = () => {
    setElements(prev => [
      ...prev,
      { id: Date.now(), type: "image", src: "/placeholder.png", x: 150, y: 150 }
    ]);
  };

  const saveProject = () => {
    localStorage.setItem("project", JSON.stringify(elements));
    alert("Project saved!");
  };

  const exportJSX = () => {
    let jsxCode = elements
      .map(el => {
        if (el.type === "text")
          return `<p style={{position:"absolute", left:${el.x}, top:${el.y}}}>${el.text}</p>`;
        if (el.type === "button")
          return `<button style={{position:"absolute", left:${el.x}, top:${el.y}}}>Button</button>`;
        if (el.type === "image")
          return `<img src="${el.src}" style={{position:"absolute", left:${el.x}, top:${el.y}}} />`;
        return "";
      })
      .join("\n");

    const blob = new Blob([jsxCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ExportedUI.jsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2 className="sidebar-heading">Builder (MVP)</h2>
        <button className="sidebar-btn btn-blue" onClick={addText}>Add Text</button>
        <button className="sidebar-btn btn-green" onClick={addButton}>Add Button</button>
        <button className="sidebar-btn btn-purple" onClick={addImage}>Add Image</button>
        <button className="sidebar-btn btn-yellow" onClick={saveProject}>Save Project</button>
        <button className="sidebar-btn btn-red" onClick={exportJSX}>Export JSX</button>
      </div>
      <Canvas elements={elements} setElements={setElements} />
    </div>
  );
}

