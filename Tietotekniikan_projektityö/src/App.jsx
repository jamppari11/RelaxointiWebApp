import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home as HomeIcon, User, Calendar } from "lucide-react";
import Home from "./pages/Home";
import Exercises from "./pages/Exercises";

// Temporary pages until you create separate files for them
function KalenteriPage() {
  return <h1>Kalenteri</h1>;
}

function ProfiiliPage() {
  return <h1>Profiili</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Main screen area */}
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/harjoitukset/:categoryId" element={<Exercises />} />
            <Route path="/kalenteri" element={<KalenteriPage />} />
            <Route path="/profiili" element={<ProfiiliPage />} />
          </Routes>
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="bottom-nav">
          <NavLink to="/" className="nav-item">
            <HomeIcon size={24} />
            <span>Koti</span>
          </NavLink>

          <NavLink to="/kalenteri" className="nav-item">
            <Calendar size={24} />
            <span>Kalenteri</span>
          </NavLink>

          <NavLink to="/profiili" className="nav-item">
            <User size={24} />
            <span>Profiili</span>
          </NavLink>
        </nav>
      </div>
    </BrowserRouter>
  );
}