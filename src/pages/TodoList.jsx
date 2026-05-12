import { useState } from "react";
import { Link } from "react-router-dom";
import TodoItem from "../components/TodoItem";
import AddTodo from "./AddTodo";

const TodoList = () => {
  const [myTasks, setMyTasks] = useState([
    { id: 1, text: "Finalize React Syllabus", status: "Pending" },
    { id: 2, text: "Code Debugging Session", status: "Done" },
  ]);

  const handleAdd = (newTask) => {
    setMyTasks([...myTasks, newTask]);
  };

  const handleDelete = (id) => {
    setMyTasks(myTasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">My Todo List</h2>

        <Link to="add" className="btn btn-primary px-4 rounded-pill">
          <i className="fa-solid fa-plus me-2"></i>
          New Task
        </Link>
      </div>

      <div className="row">
        <div className="col-md-7">
          <div className="list-group shadow-sm border-0">
            {myTasks.map((t) => (
              <TodoItem key={t.id} task={t} onDelete={handleDelete} />
            ))}
          </div>
        </div>

        <div className="col-md-5">
                    {/* here we can use outlet insted of the component AddToDo but i can't handle it to make the add btn add task gives me errors  */}
          <AddTodo handleAdd={handleAdd} />
        </div>
      </div>
    </div>
  );
};

export default TodoList;