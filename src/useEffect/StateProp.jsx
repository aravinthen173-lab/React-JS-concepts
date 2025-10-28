import React, { useState, useEffect } from "react";

function StateProp() {
  const [color, setColor] = useState("lightblue");

  // Run only when color changes
  useEffect(() => {
    document.body.style.backgroundColor = color;
    console.log("Background color changed to:", color);
  }, [color]); // 👈 dependency is "color"

  return (
    <div style={{ padding: "20px" }}>
      <h2>Change Background with useEffect</h2>
      <button onClick={() => setColor("lightblue")}>Light Blue</button>
      <button onClick={() => setColor("lightgreen")}>Light Green</button>
      <button onClick={() => setColor("lightpink")}>Light Pink</button>
    </div>
  );
}

export default StateProp;
