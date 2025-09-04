import React, { useState } from "react";
import TaskList from "./TaskList";

function Tasks() {
  const [tasks, setTasks] = useState("");
  const [tasksList, setTaskList] = useState(Array());

  
  /**
   * Function to update the state from child component
   * @param {*} newItem 
   */
  const addItem = (newItem) => {
    setTaskList(newItem);
  };
  
  /**
   * Handles the Submit of the task addition
   * @param {*} e 
   */
  function handleSubmit(e) {
    e.preventDefault();
    if (tasks !== "") {
      const newTaskList = [...tasksList];
      newTaskList.push(tasks);
      setTaskList(newTaskList);
      setTasks("");
    }
  }



  return (
    <div>
      <h1>To Do List</h1>
      <input
        onChange={(e) => setTasks(e.target.value)}
        value={tasks}
        type="text"
        placeholder="Add a To-Do item"
        id="todo-input"
      />
      <button className="add-todo" onClick={handleSubmit}> + ADD TODO</button>
      <TaskList tasks={tasksList} addItem={addItem} />
    </div>
  );
}

export default Tasks;
