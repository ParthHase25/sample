
import './App.css';

import logo from './assets/Ship_24_hr_logo_c2c-1-removebg-preview 2.png';
import blueDart from './assets/Blue_Dart_logo_transparent 1.png';
import amazon from './assets/amazon-shipping-partner-logo-removebg-preview 1.png';
import dtdc from './assets/DTDC_logo 1.png';
import delhivery from './assets/delhivery-logo-png_seeklogo-356432-removebg-preview 1.png';

import deliveryMan from './assets/png-transparent-delivery-man-thumbnail-removebg-preview 1.png';
import servicesImg from './assets/WhatsApp Image 2025-04-09 at 4.20.15 PM 2.png';
import whyImg2 from './assets/2.png';
import whyImg3 from './assets/3.png';
import whyImg4 from './assets/4.png';
import whyImg5 from './assets/5.png';
import whyImg6 from './assets/6.png';

function App() {
  return (
    <div className="landing-root">
      <header className="landing-header">
        <img src={logo} alt="Ship24HR Logo" className="logo-main" />
        <nav className="landing-nav">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Track Order</a>
          <a href="#">Rate Calculator</a>
          <a href="#">Services</a>
          <a href="#">Resources</a>
        </nav>
        <div className="landing-header-actions">
          <button className="header-login">Login</button>
          <button className="header-signup">Sign Up</button>
        </div>
      </header>
      <main className="landing-main">
        <section className="landing-hero">
          <div className="hero-content">
            <h1>Your E-Commerce<br />Shipping, Simplified</h1>
            <p>Ship smarter, not harder. We handle the complexities<br />of logistics so you can focus on growing your business.</p>
            <div className="hero-actions">
              <button className="hero-signup">Sign Up</button>
              <button className="hero-login">Login</button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-bg">
              <img src={deliveryMan} alt="Delivery Person" className="hero-image" />
            </div>
          </div>
        </section>
        <section className="landing-partners">
          <h2>OUR SHIPPING PARTNERS</h2>
          <div className="partners-logos">
            <img src={blueDart} alt="Blue Dart" />
            <img src={amazon} alt="Amazon Shipping" />
            <img src={dtdc} alt="DTDC" />
            <img src={delhivery} alt="Delhivery" />
          </div>
        </section>
        {/* Services Section */}
        <section className="services-section">
          <h2 className="services-title">
            <span style={{ color: '#003366' }}>Discover</span> <span style={{ color: '#B6862B' }}>Our Services</span>
          </h2>
          <div className="services-content">
            <div className="services-image-col">
              <img
                src={servicesImg}
                alt="Delivering Success, One Shipment at a Time!"
                className="services-image"
              />
            </div>
            <div className="services-list-col">
              <div className="service-box">MULTI-COURIER INTEGRATION</div>
              <div className="service-box">COURIER RECOMMENDATION ENGINE</div>
              <div className="service-box">ORDER TRACKING</div>
              <div className="service-box">HYPERLOCAL DELIVERY SERVICES</div>
            </div>
          </div>
        </section>
        {/* Why Choose Ship24HR Section */}
        <section className="why-choose-section">
          <h2 className="why-choose-title">
            Why Choose <span style={{ color: '#B6862B' }}>Ship24HR</span>?
          </h2>
          <div className="why-choose-cards">
            <div className="why-card" style={{ backgroundImage: `url(${whyImg2})` }}>
              <div className="why-card-content"></div>
            </div>
            <div className="why-card" style={{ backgroundImage: `url(${whyImg3})` }}>
              <div className="why-card-content"></div>
            </div>
            <div className="why-card" style={{ backgroundImage: `url(${whyImg4})` }}>
              <div className="why-card-content"></div>
            </div>
            <div className="why-card" style={{ backgroundImage: `url(${whyImg5})` }}>
              <div className="why-card-content"></div>
            </div>
            <div className="why-card" style={{ backgroundImage: `url(${whyImg6})` }}>
              <div className="why-card-content"></div>
            </div>
          </div>
        </section>
        {/* Call-to-Action Section */}
        <section className="cta-section">
          <div className="cta-card">
            <div className="cta-ready">Are You Ready?</div>
            <div className="cta-title">Transform Your<br />Shipping Experience</div>
            <button className="cta-button">GET STARTED</button>
          </div>
        </section>
        {/* Footer Section */}
        <footer className="landing-footer">
          <div className="footer-content">
            <div className="footer-logo-col">
              <img src={logo} alt="Ship24HR Logo" className="footer-logo" />
              <div className="footer-tagline">SHIP THAT SAILS FOR YOUR BUSINESS</div>
            </div>
            <div className="footer-links-col">
              <div className="footer-links-group">
                <div className="footer-links-title">Quick Links</div>
                <a href="#">Home</a>
                <a href="#">About us</a>
                <a href="#">Our Blog</a>
                <a href="#">Contact Us</a>
              </div>
              <div className="footer-links-group">
                <div className="footer-links-title">Support</div>
                <a href="#">Privacy Policy</a>
                <a href="#">Refund Policy</a>
                <a href="#">Cancellation Policy</a>
                <a href="#">FAQs</a>
                <a href="#">Terms and Conditions</a>
              </div>
              <div className="footer-links-group">
                <div className="footer-links-title">Our Services</div>
                <a href="#">Domestic Shipping</a>
                <a href="#">B2B Shipping</a>
                <a href="#">B2C Shipping</a>
                <a href="#">International Shipping</a>
              </div>
              <div className="footer-links-group">
                <div className="footer-links-title">Quick Links</div>
                <a href="#">Facebook</a>
                <a href="#">Whatsapp</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
                <a href="#">Youtube</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>

  );
}

export default App;
