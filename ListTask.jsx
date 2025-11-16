import { useState } from 'react';
import TaskCard from './TaskCard'; // Assuming TaskCard is in a separate file

export default function ListTask({ tasks, onDelete, onEdit, onToggle }) {
    const [filteredTasks, setFilteredTasks] = useState(tasks);
    const TaskList = () => {
        const taskItems = tasks.map((task) => (
            <TaskCard
                key={task.id}
                task={task}
                onDelete={onDelete}
                onEdit={onEdit}
                onToggle={onToggle}
            />
        ));
        return taskItems;
    }

    const handleFilter = (filterCriteria) => {
        setFilteredTasks(tasks.filter(task => task.status === filterCriteria));
    };

    return (
        <div className="list-task">
            <h2 className="list-task-title">Tasks</h2>
            <button onClick={() => handleFilter('completed')}>Show Completed</button>
            <button onClick={() => handleFilter('pending')}>Show Pending</button>
            <div className="task-list">
                {filteredTasks.length === 0 ? (
                    <p className="no-tasks">No tasks yet. Add one to get started!</p>
                ) : (
                    filteredTasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onDelete={onDelete}
                            onEdit={onEdit}
                            onToggle={onToggle}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

// TaskCard component is kept as is since it's already defined in the existing code
