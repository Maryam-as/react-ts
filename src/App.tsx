import NewTodo from "./components/NewTodo";
import Todos from "./components/Todos";
import Todo from "./models/todo";

function App() {
  // Here we create an array of Todo instances using the Todo class.
  // Each Todo object automatically gets a unique id (based on the current timestamp)
  // and stores the provided text. By instantiating the class, we ensure that all todos
  // have a consistent structure and benefit from TypeScript's type checking and IntelliSense.
  // This approach makes it easier to manage todo data throughout the app.
  const todos = [new Todo("Learn React"), new Todo("Learn TypeScript")];

  const addTodoHandler = (todoText: string) => {};

  return (
    <>
      <NewTodo onAddTodo={addTodoHandler} />
      <Todos todos={todos} />
    </>
  );
}

export default App;
