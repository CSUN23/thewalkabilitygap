import { useEffect, useRef, useState } from 'react'
import './theme.css'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Trail from './components/Trail'
import Methodology from './pages/Methodology'
import MeetTheTeam from './pages/About'
import Timeline from './pages/Timeline'
import Bibliography from './pages/Bib'
import Data from './pages/Data'
import Analysis from './pages/Analysis'
import ScrollToTop from './components/ScrollToTop'

function App() {
  // const [count, setCount] = useState(0);
  return (
    <BrowserRouter basename="/thewalkabilitygap/">
      <ScrollToTop />
      <nav className="topBar">
        <Link to="/" className="brand">The Walkability Gap</Link>

        <div className="navLinks">
          <NavLink to="/data">Data</NavLink>
          <NavLink to="/timeline">Timeline</NavLink>
          <NavLink to="/analysis">Analysis</NavLink>
          <NavLink to="/methodology">Methodology</NavLink>
          <NavLink to="/bibliography">Bibliography</NavLink>
          <NavLink to="/team">Meet the Team</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/team" element={<MeetTheTeam />} />
        <Route path="/methodology" element={<Methodology />} />
        <Route path="/bibliography" element={<Bibliography />} />
        <Route path="/data" element={<Data />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/analysis" element={<Analysis />} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
