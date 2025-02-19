import React, { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleClick = () => {
      setClicking(true);
      setTimeout(() => setClicking(false), 150);
    };

    document.addEventListener("mousemove", updatePosition);
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("mouseup", () => setClicking(false));

    return () => {
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("mouseup", () => setClicking(false));
    };
  }, []);

  return (
    <img
      src="public\images and videos\cursor-removebg-preview.png"  // Make sure this path is correct
      alt="Custom Cursor"
      className={`fixed pointer-events-none transition-transform duration-100 ${
        clicking ? "scale-125 opacity-75" : ""
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: "80px",  // Adjust size as needed
        height: "80px",
        transform: "translate(-50%, -50%)", // Center cursor on click point
        zIndex: 9999,
      }}
    />
  );
}
