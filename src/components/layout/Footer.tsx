import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
const Instagram = ({size=24}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
import './Footer.css';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) {
        observer.unobserve(footerRef.current);
      }
    };
  }, []);

  return (
    <footer ref={footerRef} className="footer reveal">
      <div className="footer-top-border"></div>
      <div className="footer-container">
        <div className="footer-column stagger-1">
          <div className="footer-logo">3.14</div>
          <div className="footer-brand">ATELIER LOMÉ</div>
          <div className="footer-tagline">Eat • Drink • Chill</div>
        </div>

        <div className="footer-column stagger-2">
          <nav className="footer-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/menu">Menu</NavLink>
            <NavLink to="/about">À propos</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>

        <div className="footer-column stagger-3">
          <div className="footer-contact-item">
            <Instagram size={18} />
            <a href="https://www.instagram.com/3.14atelierlome/" target="_blank" rel="noopener noreferrer">
              @3.14atelierlome
            </a>
          </div>
          <div className="footer-contact-item">
            <Phone size={18} />
            <span>+228 79 51 97 97</span>
          </div>
          <div className="footer-contact-item">
            <MapPin size={18} />
            <span>Hanoukopé · Lomé, Togo</span>
          </div>
        </div>
      </div>
      
      <div className="footer-legal">
        © 2026 3.14 Atelier Lomé — Tous droits réservés
      </div>
    </footer>
  );
}
