import { useEffect } from 'react'
import Home from './pages/home/Home';
import Linktree from './pages/linktree/Linktree';
import Aos from 'aos'
import "aos/dist/aos.css";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  useEffect(() => {
    Aos.init()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/linktree" element={<Linktree />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
