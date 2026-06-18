import { useState } from "react";

function GroceriesApp() {
  const [groceries, setGroceries] = useState([
    { id: 1, name: "Milk" },
    { id: 2, name: "Eggs" },
    { id: 3, name: "Bread" },
  ]);

  const [newGrocery, setNewGrocery] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (newGrocery.trim() === "") return;
    const newItem = {
      id: Date.now(),
      name: newGrocery,
    };
    setGroceries([...groceries, newItem]);
    setNewGrocery("");
  };

  const handleRemove = (id) => {
    const updatedGroceries = groceries.filter(item => item.id !== id);
    setGroceries(updatedGroceries);
  };

  return (
    <div>
      <h1>Groceries App</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add grocery item"
          value={newGrocery}
          onChange={(e) => setNewGrocery(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {groceries.map(item => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => handleRemove(item.id)} style={{ marginLeft: "10px" }}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GroceriesApp;
