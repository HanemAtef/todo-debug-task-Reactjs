import { useState } from "react";

const AddTodo = ({ handleAdd }) => {
  const [text, setText] = useState("");

  const submitTask = () => {
    if (!text.trim()) return;

    handleAdd({
      id: Date.now(),
      text,
      status: "Pending",
    });
   
    

    setText(""); 
  };

  return (
    <div className="card border-0 shadow rounded-4 p-3">
      <h5 className="fw-bold mb-3">Create New Task</h5>

      <input
        className="form-control mb-3"
        placeholder="Task title..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="btn btn-primary w-100" onClick={submitTask}>
        Add Task
      </button>
    </div>
  );
};

export default AddTodo;