import { useState, useEffect } from "react";
import type { Todo } from "./todo";
import TodoList from "./TodoList";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "todos";

const defaultTodos: Todo[] = [
  { id: uuidv4(), title: "go to school and read book", status: true },
  { id: uuidv4(), title: "go to gym", status: true },
];

function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Todo[]) : defaultTodos;
  } catch {
    return defaultTodos;
  }
}

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [newTodoTitle, setNewTodoTitle] = useState<string>("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const onInputNewTodo = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setNewTodoTitle(event.target.value);
  };

  const addNewTodo = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === "Enter" && newTodoTitle.trim() !== "") {
      setTodos([
        ...todos,
        {
          id: uuidv4(),
          title: newTodoTitle.trim(),
          status: false,
        },
      ]);

      setNewTodoTitle("");
    }
  };

  const deleteTodo = (todo: Todo): void => {
    const newTodos = todos.filter((todoItem) => todoItem.id !== todo.id);

    setTodos(newTodos);
  };

  const toggleTodoStatusHandller = (todo: Todo): void => {
    const newTodos = todos.map((todoItem) =>
      todoItem.id === todo.id
        ? { ...todoItem, status: !todoItem.status }
        : todoItem,
    );

    setTodos(newTodos);
  };

  const editTodoTitleHandller = (todo: Todo, newTitleValue: string): void => {
    const newTodos = todos.map((todoItem) =>
      todoItem.id === todo.id
        ? { ...todoItem, title: newTitleValue }
        : todoItem,
    );

    setTodos(newTodos);
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-full px-4 py-8 mx-auto shadow lg:w-1/3 bg-white">
        <div className="flex items-center mb-6">
          <h1 className="mr-6 text-4xl font-bold text-purple-600">TO DO APP</h1>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="What needs to be done today?"
            className="w-full px-2 py-3 border rounded outline-none border-grey-600"
            onChange={onInputNewTodo}
            onKeyDown={addNewTodo}
            value={newTodoTitle}
          />
        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodoStatusHandller}
          editTodoTitle={editTodoTitleHandller}
        />
      </div>
    </div>
  );
}
