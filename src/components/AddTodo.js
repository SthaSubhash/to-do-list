import React, { useState } from "react";

export default function AddTodo(props) {
  const [title, setTitle] = useState("");
  const [extra, setExtra] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!title) {
      alert("Title cannot be empty!");
    } else {
      props.addTodo(title, extra);
      setTitle("");
      setExtra("");
    }
  }
  return (
    <div className="container my-3">
      <h3>Add a ToDo Item</h3>
      <form onSubmit={props.addTodo}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            ToDo Item
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            aria-describedby="emailHelp"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="extra" className="form-label">
            Extra
          </label>
          <input
            type="text"
            className="form-control"
            id="extra"
            value={extra}
            onChange={(e) => {
              setExtra(e.target.value);
            }}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-sm"
          onClick={submit}
        >
          Add
        </button>
      </form>
    </div>
  );
}
