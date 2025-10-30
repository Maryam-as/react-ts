import { FC, useContext } from "react";

import TodoItem from "./TodoItem";
import classes from "./Todos.module.css";
import { TodosContext } from "../store/todos-context";

// The Todos component receives an array of Todo objects as props.
// Here, we use the Todo class both as a constructor (to create Todo instances elsewhere)
// and as a type annotation (Todo[]) to describe the expected shape of each todo.
// In TypeScript, classes can serve a dual role — they act as runtime values (for instantiation)
// and as compile-time types (for static type checking). This lets us maintain strong typing
// and ensure that each todo passed into the component has the correct structure.
const Todos: FC = () => {
  const { items, removeTodo } = useContext(TodosContext);

  return (
    <ul className={classes.todos}>
      {items.map((item) => (
        <TodoItem
          key={item.id}
          text={item.text}
          onRemove={removeTodo.bind(null, item.id)}
        />
      ))}
    </ul>
  );
};

export default Todos;
