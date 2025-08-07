import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Todo List</h1>
      <form>
        <input type="text" placeholder="Add a new task" />
        <button type="submit">Add</button>
      </form>
      <ul>
        <li>
          <input type="checkbox" />
          <span>Sample Task</span>
          <button>Delete</button>
        </li>
      </ul>
    </>
  )
}

export default App
