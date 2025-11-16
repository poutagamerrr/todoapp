import React from 'react'

export default function TaskFilter({ onFilterChange, activeFilter }) {

    const filters = ['All', 'Completed', 'Pending'];
    return (
        <div className='task-filter'>
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={'filter-btn ${activeFilter === filter ? "active" : ""} '}
                    onClick={() => onFilterChange(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>

    )
}