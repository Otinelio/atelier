import { useState } from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
const Instagram = ({size=24}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
import { useRestaurantData } from '../../hooks/useRestaurantData';
import './Contact.css';

export function Contact() {
  const { data } = useRestaurantData();
  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    date: '',
    time: '20:00',
    note: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, guests, date, time, note } = formData;
    if (!name || !date || !time) return;

    const message = `Réservation :\nNom : ${name}\nPersonnes : ${guests}\nDate : ${date} à ${time}\nNote : ${note || 'Aucune'}`;
    window.open(`https://wa.me/${data.restaurant.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="contact-page page-enter">
      <div className="container contact-container">
        <div className="contact-content">
          <h1 className="contact-title">Contact & Réservation</h1>
          <p className="contact-subtitle">Nous serons ravis de vous accueillir.</p>

          <div className="contact-info">
            <div className="info-item">
              <MapPin size={18} />
              <span>{data.restaurant.address} (près de l'ancien Lonato / Haie Vive)</span>
            </div>
            <div className="info-item">
              <Clock size={18} />
              <span>{data.restaurant.hours}</span>
            </div>
            <div className="info-item">
              <Phone size={18} />
              <span>{data.restaurant.whatsapp.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{2})/, '+$1 $2 $3 $4 $5')}</span>
            </div>
            <div className="info-item">
              <Instagram size={18} />
              <a href={data.restaurant.instagram} target="_blank" rel="noopener noreferrer">@3.14atelierlome</a>
            </div>
          </div>

          <a 
            href={`https://wa.me/${data.restaurant.whatsapp}`}
            target="_blank" 
            rel="noopener noreferrer"
            className="whatsapp-main-btn animate-spring"
          >
            <MessageCircle size={24} />
            <div className="btn-text">
              <span className="btn-title">Envoyer un message WhatsApp</span>
              <span className="btn-action">RÉSERVER OU POSER UNE QUESTION</span>
            </div>
          </a>

          <div className="reservation-form-container">
            <h2 className="form-title">Réserver une table</h2>
            <form className="reservation-form" onSubmit={handleReservation}>
              <div className="form-group">
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Votre nom complet" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <select name="guests" value={formData.guests} onChange={handleInputChange}>
                    {[1,2,3,4,5,6,7,8,9,10, "10+"].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'personne' : 'personnes'}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <select name="time" value={formData.time} onChange={handleInputChange}>
                    <option value="12:00">12:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="18:00">18:00</option>
                    <option value="19:00">19:00</option>
                    <option value="20:00">20:00</option>
                    <option value="21:00">21:00</option>
                    <option value="22:00">22:00</option>
                    <option value="23:00">23:00</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <textarea 
                  name="note" 
                  placeholder="Demandes spéciales, allergies, événement..." 
                  rows={2}
                  value={formData.note}
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">Réserver via WhatsApp</button>
            </form>
          </div>
        </div>

        <div className="contact-map">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15873.916327663248!2d1.218526!3d6.134015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113185419%3A0x3224b5422caf411d!2sLom%C3%A9%2C%20Togo!5e0!3m2!1sen!2sus!4v1715691000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Carte 3.14 Atelier"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
