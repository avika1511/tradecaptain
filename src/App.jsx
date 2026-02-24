import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import JoinNow from './pages/JoinNow'

export default function App() {
  return (
    <BrowserRouter basename='/tradecaptain'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join-now" element={<JoinNow />} />
      </Routes>
    </BrowserRouter>
  )
}
