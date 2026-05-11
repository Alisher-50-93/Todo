import { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo() {
    if (task === "") return;

    setTodos([...todos, task]);
    setTask("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div className="p-5 bg-white rounded-xl w-[400px]">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Vazifa yozing..." value={task} onChange={(e) => setTask(e.target.value)} className="border p-2 flex-1 rounded"/>
        <button onClick={addTodo} className="bg-blue-500 text-white px-4 rounded">
          Qo'shish
        </button>
      </div>

      {todos.map((todo, index) => (
        <div key={index} className="flex justify-between border p-2 rounded mb-2">
          <p>{todo}</p>
          <button onClick={() => deleteTodo(index)} className="text-red-500">
          O'chirish
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;