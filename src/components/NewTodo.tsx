import { useContext, useRef } from "react";

import classes from "./NewTodo.module.css";
import { TodosContext } from "../store/todos-context";

const NewTodo: React.FC = () => {
  const { addTodo } = useContext(TodosContext);

  // In TypeScript, we must provide a type argument to useRef to specify what kind of element
  // the ref will point to — in this case, an HTMLInputElement. The initial value is set to null,
  // because the ref doesn't point to any element until the input is rendered.
  //
  // So, useRef<HTMLInputElement>(null) tells TypeScript that:
  // - The ref will eventually hold a reference to an <input> element.
  // - Until then, it can be null.
  const todoTextInputRef = useRef<HTMLInputElement>(null);

  const submitHandler = (event: React.FormEvent) => {
    event.preventDefault();
    // The exclamation mark (!) after `todoTextInputRef.current` is the non-null assertion operator.
    // In TypeScript, `todoTextInputRef.current` can be `null` before the input is mounted,
    // but we know that by the time the submitHandler runs, the input is already rendered
    // and the ref is safely assigned. Using `!` tells TypeScript:
    // “I’m sure this value is not null or undefined here.”
    // This lets us safely access `.value` without TypeScript throwing an error.
    const enteredText = todoTextInputRef.current!.value;

    // User input validation
    if (enteredText.trim().length === 0) {
      // Throw an error
      return;
    }

    addTodo(enteredText);
  };

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <label htmlFor="text">Todo text</label>
      <input ref={todoTextInputRef} type="text" id="text" name="text" />
      <button>Add Todo</button>
    </form>
  );
};

export default NewTodo;
