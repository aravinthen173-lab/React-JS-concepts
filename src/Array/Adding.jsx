import React, { useState } from "react";

function Adding() {
  const [items, setItems] = useState(["banana", "apple"]);
  const [newitem, setNewitem] = useState("");

  function handleAdd() {
    if (newitem.trim() === "") {
      return;
    }
    setItems([...items, newitem]);
    setNewitem("");
  }

  function handleChange(e) {
    setNewitem(e.target.value);
  }

  return (
    <>
      <h1>Items: {items.join(", ")}</h1>
      <input onChange={handleChange} value={newitem} type="text" placeholder="enter values" />
      <button onClick={handleAdd}>Submit</button>
    </>
  );
}

export default Adding;