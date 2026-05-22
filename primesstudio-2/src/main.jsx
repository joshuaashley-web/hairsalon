import React from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarCheck, Clock, MapPin, Phone, Mail, Star, Scissors, CheckCircle, Instagram, ChevronRight } from 'lucide-react';
import './style.css';

const gallery = [
  'https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1634302086887-13b558845491?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80'
];

const services = [
  { name: 'Classic Haircut', price: '$35', time: '30 min', text: 'Clean, sharp haircut with professional finishing.' },
  { name: 'Skin Fade', price: '$45', time: '45 min', text: 'Smooth blend, crisp detail, and premium styling.' },
  { name: 'Beard Trim', price: '$20', time: '20 min', text: 'Shape, line-up, and beard maintenance.' },
  { name: 'Haircut + Beard', price: '$60', time: '60 min', text: 'Complete grooming package for a polished look.' }
];

function App() {
  return (
    <main>
      <header className="nav">
        <div className="brand"><span><Scissors size={18}/></span> PrimeCuts Studio</div>
        <nav>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#booking">Book</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="navBtn" href="#booking">Book Now</a>
      </header>

      <section className="hero">
        <div className="heroText">
          <p className="eyebrow">Premium barber booking website</p>
          <h1>Modern barbershop experience built to get more appointments.</h1>
          <p className="subtext">Showcase your services, display your best cuts, collect booking requests, and make your barbershop look professional online.</p>
          <div className="heroActions">
            <a className="primary" href="#booking">Request Appointment <ChevronRight size={18}/></a>
            <a className="secondary" href="#gallery">View Gallery</a>
          </div>
          <div className="stats">
            <div><b>24/7</b><span>Booking requests</span></div>
            <div><b>4.9★</b><span>Client-ready design</span></div>
            <div><b>Fast</b><span>Mobile experience</span></div>
          </div>
        </div>
        <div className="heroCard">
          <img src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80" alt="Barber cutting hair" />
          <div className="floatingCard">
            <CalendarCheck size={20}/>
            <div><b>New booking request</b><span>Haircut + beard, Friday 3:30 PM</span></div>
          </div>
        </div>
      </section>

      <section className="strip">
        <div><Clock size={20}/> Open Mon–Sat</div>
        <div><MapPin size={20}/> Local barbershop ready</div>
        <div><Phone size={20}/> Quick customer inquiries</div>
      </section>

      <section id="services" className="section">
        <div className="sectionHead">
          <p className="eyebrow">Services</p>
          <h2>Clean service menu with pricing</h2>
          <p>Make it easy for customers to know what you offer before they book.</p>
        </div>
        <div className="serviceGrid">
          {services.map((service) => (
            <div className="serviceCard" key={service.name}>
              <div className="serviceTop"><h3>{service.name}</h3><span>{service.price}</span></div>
              <p>{service.text}</p>
              <small>{service.time}</small>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="section darkSection">
        <div className="sectionHead light">
          <p className="eyebrow">Gallery</p>
          <h2>Show your best cuts and shop atmosphere</h2>
          <p>Pictures make the website feel real, premium, and trustworthy.</p>
        </div>
        <div className="galleryGrid">
          {gallery.map((image, index) => <img key={index} src={image} alt={`Barbershop gallery ${index + 1}`} />)}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Why it works</p>
          <h2>A website that helps people take action.</h2>
          <p className="lead">Most customers check online before they call. This layout makes your barbershop look established and makes booking simple.</p>
          <div className="checks">
            <p><CheckCircle/> Mobile-first design</p>
            <p><CheckCircle/> Clear haircut prices</p>
            <p><CheckCircle/> Booking request form</p>
            <p><CheckCircle/> Gallery and social proof</p>
          </div>
        </div>
        <div className="reviewBox">
          <div className="stars"><Star/><Star/><Star/><Star/><Star/></div>
          <h3>“Clean layout, easy booking, and professional presentation.”</h3>
          <p>This demo can be customized for any local barbershop with their name, prices, photos, reviews, and contact information.</p>
        </div>
      </section>

      <section id="booking" className="booking">
        <div>
          <p className="eyebrow">Book a cut</p>
          <h2>Request your appointment</h2>
          <p>Use this section to collect customer names, phone numbers, preferred service, and appointment time.</p>
        </div>
        <form>
          <input placeholder="Full name" />
          <input placeholder="Phone number" />
          <select>
            <option>Classic Haircut</option>
            <option>Skin Fade</option>
            <option>Beard Trim</option>
            <option>Haircut + Beard</option>
          </select>
          <input placeholder="Preferred date/time" />
          <textarea placeholder="Any special request?" />
          <button type="button">Send Booking Request</button>
        </form>
      </section>

      <footer id="contact">
        <div>
          <h2>PrimeCuts Studio</h2>
          <p>Premium barber booking website demo built for modern barbershops.</p>
        </div>
        <div className="footerLinks">
          <p><Phone size={17}/> (619) 381-4947</p>
          <p><Mail size={17}/> joshua.shly1@gmail.com</p>
          <p><Instagram size={17}/> @primecutsstudio</p>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
