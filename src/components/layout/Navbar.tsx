import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Info, MapPin } from 'lucide-react';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isPublicPage = ['/', '/about', '/contact', '/menu'].includes(location.pathname);

  if (!isPublicPage) return null;

  return (
    <>
      <header className={`top-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-logo" onClick={() => navigate('/')}>
            3.14
          </div>
          <nav className="navbar-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
            <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : '')}>
              Menu
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
              À propos
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contact
            </NavLink>
            <button className="navbar-cta" onClick={() => navigate('/menu')}>
              Commander
            </button>
          </nav>
        </div>
      </header>

      <nav className="bottom-navbar">
        <NavLink to="/" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
          <Home size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/menu" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
          <UtensilsCrossed size={20} />
          <span>Menu</span>
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
          <Info size={20} />
          <span>À propos</span>
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
          <MapPin size={20} />
          <span>Contact</span>
        </NavLink>
      </nav>
    </>
  );
}
