import { Routes, Route } from "react-router-dom";

import { Home } from "./components/Pages/Home/Home"

import { About } from "./components/Pages/About/About";
import { MemoryGame } from "./components/Pages/GamePage/AllGames/MemoryGame/MemoryGame";
import { Chamber } from "./components/Pages/GamePage/AllGames/Chamber/Chamber";
import { Games } from "./components/Pages/GamePage/Games";
import { GuessTheSpy } from "./components/Pages/GamePage/AllGames/GuessTheSpy/GuessTheSpy";


function App() {


  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/games" element={<Games />} />
      <Route path="/about" element={<About />} />


      {/*Games Routes*/}
      <Route path="/MemoryGame" element={<MemoryGame />} />
      <Route path="/GuessTheSpy" element={<GuessTheSpy />} />
      <Route path="/game3" element={<Chamber />} />

    </Routes>
  )
}

export default App