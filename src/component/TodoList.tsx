import type { Todo } from "./todo";
import TodoListItem from "./TodoListItem";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (todo: Todo) => void;
  toggleTodo: (todo: Todo) => void;
  editTodoTitle: (todo: Todo, newTitle: string) => void;
}

export default function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
  editTodoTitle,
}: TodoListProps) {
  return (
    <ul className="list-reset">
      {todos.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodoTitle={editTodoTitle}
        />
      ))}
    </ul>
  );
}
