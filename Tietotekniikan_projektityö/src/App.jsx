import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home, Search, Bell, User, Calendar } from "lucide-react";
import "./App.css";

// Example pages (you can move these into separate files later)
function HomePage() {
  return <h1>Home Feed</h1>;
}

function SearchPage() {
  return <h1>Search</h1>;
}

function NotificationsPage() {
  return <h1>Notifications</h1>;
}

function ProfilePage() {
  return <h1>Profile</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Main screen area */}
        <main className="page-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="bottom-nav">
          <NavLink to="/" className="nav-item">
            <Home size={24} />
            <span>Koti</span>
          </NavLink>


          <NavLink to="/notifications" className="nav-item">
            <Calendar size={24} />
            <span>Kalenteri</span>
          </NavLink>

          <NavLink to="/profile" className="nav-item">
            <User size={24} />
            <span>Profiili</span>
          </NavLink>
        </nav>
      </div>
    </BrowserRouter>
  );
}
