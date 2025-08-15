import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  return (
    <>
      <div className="App">
        <h1>To Do List De Facundo</h1>
        <input type="text" className="ingresar-tareas" placeholder="Añadir una nueva tarea"/>
        <button>ADD</button>
        <ul className="task-list">
          <li className="task-item">
            <input type="checkbox" />
            <span>Task 1</span>
            <button className='edit'>Edit</button>
            <button className='elim'>X</button>
          </li>
          <li className="task-item">
            <input type="checkbox" />
            <span>Task 2</span>
            <button className='edit'>Edit</button>
            <button className='elim'>X</button>
              </li>
          <li className="task-item">
            <input type="checkbox" />
            <span>Task 3</span>
            <button className='edit'>Edit</button>
            <button className='elim'>X</button>
          </li>
        </ul>
      </div>
    </>
  )
}

