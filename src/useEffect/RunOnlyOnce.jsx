import React, { useEffect } from "react";

function RunOnlyOnce() {
  // Run only once when component mounts      --> ON MOUNT
  useEffect(() => {
    alert("Welcome! The component has mounted.");
  }, []); // empty dependency → runs once

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple useEffect on Mount</h2>
      <p>This alert only appears the first time the page loads.</p>
    </div>
  );
}

export default RunOnlyOnce;
