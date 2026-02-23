/*
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/

// Keeping code above as a reference, it was default code upon creation

import "./App.css";
import Button from "./components/Button";
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <div className="container mt-5">
      <img src="/logo.png" alt="Logo" className="app-logo" />
      <SearchBar />
      <div className="d-flex align-items-stretch gap-4">
        {/*Left Column*/}
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => console.log("1")}>
            Button 1
          </Button>
          <Button size="w-100 h-100" onClick={() => console.log("2")}>
            Button 2
          </Button>
        </div>
        {/*Middle Column*/}
        <div className="d-flex flex-column flex-fill" style={{ flex: 20 }}>
          <Button size="w-100 h-100" onClick={() => console.log("3")}>
            Button 3
          </Button>
        </div>
        {/*Right Column*/}
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => console.log("4")}>
            Button 4
          </Button>
          <Button size="w-100 h-100" onClick={() => console.log("5")}>
            Button 5
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
