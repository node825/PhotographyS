import { NavLink, Route, Routes } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { BookingPage } from './pages/BookingPage'
import { CalendarPage } from './pages/CalendarPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div>
          <p className="overline">Luxury Kids Photography</p>
          <h1>N O A  Studio</h1>
        </div>

        <nav>
          <NavLink to="/" end>
            בית
          </NavLink>
          <NavLink to="/gallery">גלריה</NavLink>
          <NavLink to="/calendar">לוח שנה</NavLink>
          <NavLink to="/booking">הזמנת תמונות</NavLink>
          <NavLink to="/about">אודות</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
