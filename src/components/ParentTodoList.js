import { useState } from "react";
import Todolist from "./Todolist";
export function ParentTodolist(){
    const [todos, setTodos] = useState([
    { id: 1, text: "Sleep", done: false },
    { id: 2, text: "Eat", done: true },
    { id: 3, text: "Repeat", done: true },
  ]);
      const [newTodo, setNewTodo] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (newTodo.trim() === "") return;
    const newTodoItem = {
      id: Date.now(),
      text: newTodo,
      done: false,
    };
    setTodos([...todos, newTodoItem]);
    setNewTodo("");
  };
   const toggleDone = (id) => {
    const newTodoList = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    setTodos(newTodoList);
  };


return (
    <Todolist
      todos={todos}
      setTodos={setTodos}
      handleAdd={handleAdd}
      toggleDone={toggleDone}
      



    />

);
}

