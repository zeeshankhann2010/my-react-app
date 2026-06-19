import { useState } from "react";

export default function Todo1() {
  const [tasks, setTasks] = useState([]);

  const task1 = "Isha Prayer";

  const addTask = () => {
    setTasks([...tasks, task1]);
  };

  console.log(tasks);

  return (
    <div>
      <button onClick={addTask}>Add Task</button>

      {tasks.map((task, index) => (
        <p key={index}>{task}</p>
      ))}
    </div>
  );
}