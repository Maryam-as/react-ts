// The Todo class represents a single todo item with an id and text.
// In TypeScript, we must explicitly declare the types of class fields (like `id` and `text`)
// before using them in the constructor. This is because TypeScript enforces type safety
// and needs to know the shape of the class up front — unlike plain JavaScript, where
// properties can be added dynamically at runtime. Declaring them ensures proper type checking
// and IntelliSense support in editors.

class Todo {
  id: string;
  text: string;

  constructor(todoText: string) {
    this.text = todoText;
    this.id = new Date().toISOString();
  }
}

export default Todo;
