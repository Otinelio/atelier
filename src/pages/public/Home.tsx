import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Music, Flame, MessageCircle } from 'lucide-react';
import { useRestaurantData } from '../../hooks/useRestaurantData';
import acceuilImage from '../../assets/images/acceuil.jpg';
import acceuil1Image from '../../assets/images/acceuil1.jpg';
import acceuil2Image from '../../assets/images/acceuil2.jpg';
import './Home.css';

export function Home() {
  const navigate = useNavigate();
  const { data } = useRestaurantData();
  const [count, setCount] = useState(0);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Trigger counter if it's the counter element
            if (entry.target.classList.contains('counter-trigger')) {
              startCounter();
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const startCounter = () => {
    let start = 0;
    const end = 600;
    const duration = 1500;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
  };

  return (
    <div className="home-page page-enter">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src={acceuilImage} alt="Restaurant Ambiance" />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">3.14</h1>
          <div className="hero-subtitle">ATELIER LOMÉ</div>
          <div className="hero-tagline">Eat • Drink • Chill</div>
          <button className="hero-cta animate-spring" onClick={() => navigate('/menu')}>
            Voir le menu
          </button>
        </div>
        
        <div className="scroll-indicator"></div>
      </section>

      {/* Deux univers section */}
      <section className="univers-section">
        <div className="container univers-grid">
          <div className="univers-text reveal">
            <h2 className="univers-title">Deux univers,<br/>une adresse.</h2>
            <p className="univers-desc">
              Le jour, un restaurant où les plats africains côtoient les saveurs du monde. 
              Dès 18h, le lounge L'Uzine s'éveille : musique, chicha, cocktails, karaoké. 
              <br/><br/>
              <span className="counter-trigger reveal">
                <span className="counter-number">{count} m²</span> partagés entre deux états d'esprit — le même soin, la même âme.
              </span>
            </p>
          </div>
          <div className="univers-images">
            <img src={acceuil1Image} alt="Atelier Restaurant" className="img-1 reveal" />
            <img src={acceuil2Image} alt="L'Uzine Lounge" className="img-2 reveal" />
          </div>
        </div>
      </section>

      {/* Nos signatures section */}
      <section className="signatures-section">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-label">Ce qui nous définit</div>
            <h2 className="section-title">Trois raisons de pousser notre porte.</h2>
          </div>
          
          <div className="signatures-grid">
            <div className="signature-card reveal">
              <UtensilsCrossed size={24} className="signature-icon" />
              <h3>Street Food & Plats Africains</h3>
              <p>De la rue à l'assiette, les saveurs d'Afrique avec le soin d'un chef.</p>
            </div>
            <div className="signature-card reveal" style={{ transitionDelay: '100ms' }}>
              <Music size={24} className="signature-icon" />
              <h3>Soirées & Événements</h3>
              <p>Karaoké, BBQ dominical, party — Lomé fête au 3.14.</p>
            </div>
            <div className="signature-card reveal" style={{ transitionDelay: '200ms' }}>
              <Flame size={24} className="signature-icon" />
              <h3>BBQ du Dimanche</h3>
              <p>Plateaux BBQ à 10 000 FCFA. Un rituel dominical à Hanoukopé.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie ambiance */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="gallery-title reveal">L'atmosphère</h2>
          <div className="gallery-grid">
            <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600" alt="BBQ Meat" className="gallery-img reveal" />
            <img src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600" alt="Cocktail" className="gallery-img reveal" />
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600" alt="Restaurant Table" className="gallery-img reveal" />
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="Burger" className="gallery-img reveal" />
            <img src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600" alt="Drinks" className="gallery-img reveal" />
            <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600" alt="Party" className="gallery-img reveal" />
          </div>
        </div>
      </section>

      {/* CTA Réservation */}
      <section className="cta-section reveal">
        <div className="container cta-container">
          <h2 className="cta-title">Réservez votre table</h2>
          <p className="cta-subtitle">Ou passez simplement — nous avons toujours une place pour vous.</p>
          <a 
            href={`https://wa.me/${data.restaurant.whatsapp}?text=Bonjour, je souhaite réserver une table.`}
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <MessageCircle size={18} />
            Réserver via WhatsApp
          </a>
          <div className="cta-phone">{data.restaurant.whatsapp.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{2})/, '+$1 $2 $3 $4 $5')}</div>
        </div>
      </section>
    </div>
  );
}
