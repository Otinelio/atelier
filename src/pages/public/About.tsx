import { useEffect, useState } from 'react';
import { UtensilsCrossed, Music2, Clock, Moon } from 'lucide-react';
import './About.css';

export function About() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Check if open (between 12h and 01h)
    const checkOpenStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      // Open if hour is >= 12 OR hour is 0 (which means 00:00 to 00:59, so < 1)
      setIsOpen(hour >= 12 || hour < 1);
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-page page-enter">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80" alt="Restaurant Interior" />
          <div className="about-hero-overlay"></div>
        </div>
        <h1 className="about-hero-title reveal">Notre histoire</h1>
      </section>

      {/* Storytelling */}
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-text reveal">
            <p>
              3.14 Atelier est né d'une conviction simple : Lomé méritait un lieu à la hauteur de son énergie. 
              Pas un restaurant ordinaire — un atelier vivant, un espace hybride où l'on mange bien, où l'on boit bien, où l'on revient.
            </p>
            <blockquote className="story-quote">
              "Eat • Drink • Chill"
            </blockquote>
          </div>
          <div className="story-image reveal">
            <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80" alt="Restaurant Vibe" />
          </div>
        </div>
      </section>

      {/* Deux Univers */}
      <section className="univers-detail-section">
        <div className="container">
          <h2 className="univers-detail-title reveal">L'Atelier & L'Uzine</h2>
          
          <div className="univers-cards">
            <div className="univers-card reveal">
              <UtensilsCrossed size={32} className="univers-icon" />
              <h3>L'Atelier</h3>
              <p>Restaurant, midi au soir. Street food, plats africains, et notre fameux brunch dominical.</p>
            </div>
            <div className="univers-card reveal" style={{ transitionDelay: '100ms' }}>
              <Music2 size={32} className="univers-icon" />
              <h3>L'Uzine Lounge</h3>
              <p>Dès 18h. Cocktails créations, chicha, karaoké, et des soirées qui s'étirent jusqu'à l'aube.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section reveal">
        <div className="container">
          <div className="timeline-container">
            <div className="timeline-track"></div>
            <div className="timeline-items">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">Hanoukopé</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">600 m² ouverts</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">Les premières soirées</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">BBQ du dimanche</div>
              </div>
              <div className="timeline-item active">
                <div className="timeline-dot"></div>
                <div className="timeline-content">Aujourd'hui</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="hours-section reveal">
        <div className="container">
          <div className="hours-card">
            <div className="hours-header">
              <h2 className="hours-title">Horaires</h2>
              <div className={`status-badge ${isOpen ? 'open' : 'closed'}`}>
                {isOpen ? 'Ouvert maintenant' : 'Fermé actuellement'}
              </div>
            </div>
            
            <div className="hours-list">
              <div className="hours-item">
                <Clock size={20} className="hours-icon" />
                <span>Restaurant : 12h – 01h</span>
              </div>
              <div className="hours-item">
                <Moon size={20} className="hours-icon" />
                <span>Lounge L'Uzine : 18h – tard (parfois jusqu'à 6h)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
