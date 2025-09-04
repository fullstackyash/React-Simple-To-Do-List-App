import React, { useRef } from "react";

function TaskList({ tasks, addItem }) {
  const ref = useRef([]);

  /**
   * Function to Delete the To-Do List
   * @param {*} e 
   * @param {*} index 
   */
  function handleDelete(e, index) {
    e.preventDefault();
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    addItem(newTasks);
  }
  return (
    <div>
      <ol className="task-list">
        {tasks.map((value, index) => {
          return (
            <li>
              <p className="task-item">{value}</p> <input type="checkbox" />{" "}
              <button
                ref={(currentInput) => (ref.current[index] = currentInput)}
                onClick={(e) => handleDelete(e, index)}
                className="delete-task"
              >
                Delete
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default TaskList;
