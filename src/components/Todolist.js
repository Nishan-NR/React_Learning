import { useState } from "react";

function Todolist({todos,setTodos,newTodo,handleAdd,setNewTodo,toggleDone}) {
  
 

 

  

  return (
    <div>
      <h1>Todo--list</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Enter your tasks here"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => toggleDone(todo.id)}
            style={{
              cursor: "pointer",
              textDecoration: todo.done ? "line-through" : "none",
              color: todo.done ? "green" : "red",
            }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todolist;
