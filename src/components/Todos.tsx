import { FC } from "react";

import Todo from "../models/todo";
import TodoItem from "./TodoItem";
import classes from "./Todos.module.css";

// The Todos component receives an array of Todo objects as props.
// Here, we use the Todo class both as a constructor (to create Todo instances elsewhere)
// and as a type annotation (Todo[]) to describe the expected shape of each todo.
// In TypeScript, classes can serve a dual role — they act as runtime values (for instantiation)
// and as compile-time types (for static type checking). This lets us maintain strong typing
// and ensure that each todo passed into the component has the correct structure.
const Todos: FC<{ todos: Todo[]; onRemoveTodo: (id: string) => void }> = (
  props
) => {
  return (
    <ul className={classes.todos}>
      {props.todos.map((todo) => (
        <TodoItem
          key={todo.id}
          text={todo.text}
          onRemove={props.onRemoveTodo.bind(null, todo.id)}
        />
      ))}
    </ul>
  );
};

export default Todos;
