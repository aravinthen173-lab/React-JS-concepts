import React, { useState } from "react";

function Deleting() {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Mango"]);

  const handleDelete = (index) => {
    const updatedFruits = [...fruits]; // copy array (important in React)
    updatedFruits.splice(index, 1);    // remove one element at given index
    setFruits(updatedFruits);          // update state
  };

  return (
    <div>
      <h2>Fruits List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {fruit}{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Deleting;
