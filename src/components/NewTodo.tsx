const NewTodo = () => {
  return (
    <form>
      <label htmlFor="text">Todo text</label>
      <input type="text" id="text" name="text" />
      <button>Add Todo</button>
    </form>
  );
};

export default NewTodo;
