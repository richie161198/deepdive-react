import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Consultation from './pages/Consultation'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/consultation" element={<Consultation />} />
      </Routes>
    </BrowserRouter>
  )
}
