import { useState } from "react";

function TodoItem({ text, onDelete }) {
  return (
    <li>
      {text} <button onClick={onDelete}>Xóa</button>
    </li>
  );
}

function App_2() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([
    "Learn React",
    "Do homework",
    "Go to gym",
  ]);

  const handleAddTodo = () => {
    if (todo.trim() === "") return;

    setTodos([...todos, todo]);
    setTodo("");
  };

  const handleDeleteTodo = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="nhập công việc"
      />
      <button onClick={handleAddTodo}>Add</button>

      <ul>
        {todos.map((item, index) => (
          <TodoItem
            key={index}
            text={item}
            onDelete={() => handleDeleteTodo(index)}
          />
        ))}
      </ul>
    </div>
  );
}

export default App_2;
