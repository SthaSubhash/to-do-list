import TodoItem from "./TodoItem";

export default function Todos(props) {
  let myStyle = {
    minHeight: "70vh",
  };
  return (
    <div className="container my-3" style={myStyle}>
      <h3 className="my-3">Todo List</h3>
      {props.todos.length === 0
        ? "ToDo List is empty."
        : props.todos.map((todo) => {
            return (
              <div key={todo.sn}>
                <TodoItem todo={todo} onDelete={props.onDelete}></TodoItem>
                <hr />
              </div>
            );
          })}
    </div>
  );
}
