import './App.css';
import { useState } from 'react';
import ListTask from './components/ListTask';
import AddTask from './components/AddTask';
import TaskFilter from './components/TaskFilter';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, description: 'Learn React', isDone: false },
    { id: 2, description: 'Build a todo app', isDone: false },
    { id: 3, description: 'Master state management', isDone: true },
  ]);

  const addTask = (description) => {
    const newTask = {
      id: Date.now(),
      description,
      isDone: false,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newDescription) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, description: newDescription } : task
    ));
  };

  const toggleTaskDone = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  return (
    <main className="todo-container">
      <div className="todo-wrapper">
        <h1 className="todo-title">My Todo App</h1>
        <AddTask onAdd={addTask} />
        <ListTask
          tasks={tasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleTaskDone}
        />
      </div>
    </main>
  );
}

