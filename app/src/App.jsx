import { useEffect } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Hubby from './pages/Hubby.jsx'
import Kidos from './pages/Kidos.jsx'

const titles = { '/': 'Meredith', '/my-hubby': 'My Hubby', '/kidos': 'Kidos' }

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = titles[pathname] ?? 'Meredith'
  }, [pathname])

  return (
    <>
      <nav className="nav" aria-label="Pages">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/my-hubby">My Hubby</NavLink>
        <NavLink to="/kidos">Kidos</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-hubby" element={<Hubby />} />
          <Route path="/kidos" element={<Kidos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
