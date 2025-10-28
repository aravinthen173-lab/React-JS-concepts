import React, { useState, useEffect } from "react";

function RunOnEvery() {
  const [count, setCount] = useState(0);

  // useEffect without dependency array → runs on every render
  useEffect(() => {
    console.log("useEffect is running on every render!");
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>useEffect on Every Render</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default RunOnEvery;
