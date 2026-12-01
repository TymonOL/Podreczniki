import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="text-center mt-5">
      <h1>Podręczniki</h1>
      <p>Witaj w aplikacji do zarządzania podręcznikami!</p>
      </div>
    </>
  )
}

export default App
