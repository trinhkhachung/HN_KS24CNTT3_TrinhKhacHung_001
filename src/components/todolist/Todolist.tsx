import React, { useState } from 'react'
import './todolist.scss'

type Job = {
    id: number
    name: string
    complete: boolean
}

export default function Todolist() {
    const [jobs, setJobs] = useState<Job[]>([
        // { id: 1, name: 'Cake a todo list', complete: false },
        // { id: 2, name: 'Learn React Typescript', complete: true },
        // { id: 3, name: 'Hoc IT104', complete: false }
    ])
    const [isToggleOn, setIsToggleOn] = useState(false);
    const [newJob, setNewJob] = useState("");

    const handleToggle = () => {
        setIsToggleOn(!isToggleOn)
    }

    const handleCheck = (id: number) => {
        setJobs(prev =>
            prev.map(job =>
                job.id === id ? { ...job, complete: !job.complete } : job
            )
        )
    }

    const handleDelete = (id: number) => {
        setJobs(prev => prev.filter(job => job.id !== id))
    }

    const handleAdd = () => {
        if (newJob.trim() === "") return
        const newItem: Job = {
            id: Date.now(),
            name: newJob.trim(),
            complete: false
        }
        setJobs(prev => [...prev, newItem])
        setNewJob("")
    }

    const displayedJobs = isToggleOn
        ? [...jobs].sort((a, b) => Number(a.complete) - Number(b.complete))
        : jobs

    return (
        <div className='todolist'>
            <div className="container">
                <h1>Todo list</h1>
                <p>Get things done one item at a time</p>
                <hr />
            </div>

            {displayedJobs.map(job => (
                <div className="lits" key={job.id}>
                    <div className="list-one">
                        <p style={{ textDecoration: job.complete ? "line-through" : "none" }}>
                            {job.name}
                        </p>
                    </div>
                    <div className="list-two">
                        <input
                            type="checkbox"
                            checked={job.complete}
                            onChange={() => handleCheck(job.id)}
                        />
                        <i
                            className="fa-solid fa-trash"
                            style={{ cursor: "pointer" }}
                            onClick={() => handleDelete(job.id)}
                        ></i>
                    </div>
                </div>
            ))}

            <div className='toggle' onClick={handleToggle}>
                <p>Move done items at the end?</p>
                <i className={`fa-solid ${isToggleOn ? "fa-toggle-on" : "fa-toggle-off"}`}></i>
            </div>

            <div>
                <h2>Add to the todo list</h2>
                <input
                    className='input-text'
                    type="text"
                    value={newJob}
                    onChange={(e) => setNewJob(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                />
            </div>
            <div className="btn">
                <div className="btn-two">
                    <button onClick={handleAdd}>Add item</button>
                </div>
            </div>
        </div>
    )
}
