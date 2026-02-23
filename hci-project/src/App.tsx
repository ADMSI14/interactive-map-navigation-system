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

import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import SearchBar from "./components/SearchBar";

const translations = {
  en: {
    labs: "Labs",
    professors: "Professors",
    map: "Map",
    coop: "Co-op",
    feedback: "Feedback",
    events: "Events",
    searchPlaceholder: "Search...",
    searchButton: "Search",
    faqTitle: "FAQ",
    faqPlaceholder: "Frequently asked questions will appear here.",
  },
  fr: {
    labs: "Laboratoires",
    professors: "Professeurs",
    map: "Carte",
    coop: "Co-op",
    feedback: "Commentaires",
    events: "Événements",
    searchPlaceholder: "Rechercher...",
    searchButton: "Rechercher",
    faqTitle: "FAQ",
    faqPlaceholder: "Les questions fréquentes apparaîtront ici.",
  },
} as const;

type Lang = keyof typeof translations;

function App() {
  const [lang, setLang] = useState<Lang>("en");
  const t = translations[lang];

  return (
    <div className="container mt-3">
      <div className="d-flex justify-content-between align-items-center mb-2" style={{ position: "relative" }}>
        <div style={{ flex: 1 }} />
        <img src="/logo.png" alt="Logo" className="app-logo" style={{ flex: "0 0 auto" }} />
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }} className="lang-toggle">
          <button
            type="button"
            className={`btn btn-sm ${lang === "en" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={`btn btn-sm ms-1 ${lang === "fr" ? "btn-dark" : "btn-outline-dark"}`}
            onClick={() => setLang("fr")}
          >
            FR
          </button>
        </div>
      </div>
      <SearchBar placeholder={t.searchPlaceholder} searchButtonLabel={t.searchButton} />
      <div className="buttons-grid d-flex align-items-stretch gap-4">
        {/*Left Column*/}
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => console.log("1")}>
            {t.labs}
          </Button>
          <Button size="w-100 h-100" onClick={() => console.log("2")}>
            {t.professors}
          </Button>
        </div>
        {/*Middle Column*/}
        <div className="d-flex flex-column gap-3 flex-fill" style={{ flex: 20 }}>
          <Button size="w-100 h-100 flex-grow-1" onClick={() => console.log("3")}>
            {t.map}
          </Button>
          <Button size="w-100 btn-sm-grid" onClick={() => console.log("6")}>
            {t.feedback}
          </Button>
        </div>
        {/*Right Column*/}
        <div className="d-flex flex-column gap-3 flex-fill">
          <Button size="w-100 h-100" onClick={() => console.log("4")}>
            {t.coop}
          </Button>
          <Button size="w-100 h-100" onClick={() => console.log("5")}>
            {t.events}
          </Button>
        </div>
      </div>

      <section className="faq-placeholder py-2">
        <h2 className="h5 mb-3">{t.faqTitle}</h2>
        <p className="text-muted mb-0">{t.faqPlaceholder}</p>
      </section>
    </div>
  );
}

export default App;
