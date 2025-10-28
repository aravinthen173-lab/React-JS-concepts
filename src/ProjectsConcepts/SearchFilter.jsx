import React, { useState } from "react";

function SearchFilter() {
  // 1. Data (normally comes from API)
  const users = [
    { id: 1, name: "Aravinthen" },
    { id: 2, name: "John Doe" },
    { id: 3, name: "Meiya" },
    { id: 4, name: "Amit Sharma" },
  ];

  // 2. State for search text
  const [search, setSearch] = useState("");

  // 3. Filter data
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔍 Search Filter Example</h2>
      
      {/* Search input */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      {/* Display results */}
      <ul>
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <li key={user.id}>{user.name}</li>
          ))
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </div>
  );
}

export default SearchFilter;
