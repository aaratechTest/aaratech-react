import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* INDIA OFFICE */}
        <div className="footer-column">
          <h4 className="footer-title">India</h4>

          <address className="footer-item">
            <MapPin size={22} className="footer-icon" />
            <p>
              Unit No. 4A & 5, Ground Floor, Pinnacle Building, International
              Tech Park, Taramani, Chennai – 600113.
            </p>
          </address>

          <div className="footer-item">
            <Phone size={16} className="footer-icon" />
            <p>+91 7299978701</p>
          </div>

          <div className="footer-item">
            <Mail size={16} className="footer-icon" />
            <p>info@aaratech.com</p>
          </div>
        </div>

        {/* SINGAPORE & USA */}
        <div className="footer-column">
          <section>
            <h4 className="footer-title">Singapore</h4>
            <p className="footer-text">
              100 Jalan Sultan, #03-45, Sultan Plaza, Singapore – 199001
            </p>
          </section>

          <section className="footer-section">
            <h4 className="footer-title">USA</h4>
            <p className="footer-text">
              39555 Orchard Hill Place, Novi, MI 48375
            </p>
          </section>
        </div>

        {/* MALAYSIA */}
        <div className="footer-column">
          <h4 className="footer-title">Malaysia</h4>

          <address className="footer-item">
            <MapPin size={22} className="footer-icon" />
            <p>
              No. 15-2-2, Medan Niaga Mutiara Cheras, Jalan 3/101C, Cheras
              Business Centre, Batu 5, Jalan Cheras, 56100, Kuala Lumpur
            </p>
          </address>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4 className="footer-title">Quick Links</h4>

          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/services">Our Services</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter size={20} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Aara Tech Pvt Ltd. All rights reserved.
        </p>

        <div className="footer-policy">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
