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

import "./App.css";
import Message from "./Message";
import Button from "./components/Button";
import SearchBar from "./components/SearchBar";
//import Button2 from "./node_modules/bootstrap/js/src/button";

function App() {
  return (
    <div>
      <Message />
      <SearchBar type="rounded-btn" />
      <button className="btn btn-primary">Search</button>
      <Button onClick={() => console.log("Hello")}>Button 1</Button>
      <Button color="secondary" onClick={() => console.log("Hello Again")}>
        Button 2
      </Button>
      <Button type="rounded-btn-xl" onClick={() => console.log("Hello x3")}>
        Button 3
      </Button>
    </div>
  );
}

export default App;
