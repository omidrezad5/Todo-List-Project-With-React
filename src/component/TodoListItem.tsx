import { useState } from "react";
import type { KeyboardEvent } from "react";
import type { Todo } from "./todo";
import DeleteIcon from "./icons/DeleteIcon";
import EditIcon from "./icons/EditIcon";

interface TodoListItemProps {
  todo: Todo;
  deleteTodo: (todo: Todo) => void;
  toggleTodo: (todo: Todo) => void;
  editTodoTitle: (todo: Todo, newTitle: string) => void;
}

export default function TodoListItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodoTitle,
}: TodoListItemProps) {
  const [editMode, setEditMode] = useState(false);

  const editTodoHandler = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      editTodoTitle(todo, event.currentTarget.value);
      setEditMode(false);
    }
  };

  return (
    <li className="relative flex items-center justify-between px-2 py-6 border-b">
      {editMode ? (
        <div className="w-full flex items-center">
          <input
            type="text"
            defaultValue={todo.title}
            onKeyDown={editTodoHandler}
            className="w-full px-4 py-2 border border-gray-400"
          />
          <DeleteIcon className="ml-2" onClick={() => setEditMode(false)} />
        </div>
      ) : (
        <div>
          <div>
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => toggleTodo(todo)}
              className=""
            />
            <p
              className={`inline-block mt-1 ml-2 text-gray-600 ${
                todo.status ? "line-through" : ""
              }`}
            >
              {todo.title}
            </p>
          </div>

          <button
            type="button"
            className="absolute right-0 flex items-center space-x-1"
          >
            <EditIcon onClick={() => setEditMode(true)} />

            <DeleteIcon
              className=""
              onClick={() => {
                if (
                  window.confirm(
                    "آیا مطمئن هستید که می‌خواهید این کار را حذف کنید؟",
                  )
                ) {
                  deleteTodo(todo);
                }
              }}
            />
          </button>
        </div>
      )}
    </li>
  );
}
