import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Roots Driving School</h3>
              <p className="tagline">Learn • Drive • Succeed</p>
            </div>
            <p>Professional driving instruction with experienced, certified instructors. Building safe and confident drivers for over 15 years.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Beginner Lessons</a></li>
              <li><a href="#services">Road Test Prep</a></li>
              <li><a href="#services">Defensive Driving</a></li>
              <li><a href="#services">Lesson Packages</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={16} />
                <span>(555) 123-4567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@rootsdrivingschool.com</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>123 Main Street<br />San Francisco, CA 94102</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Roots Driving School. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--gray-900);
          color: var(--white);
          padding: var(--spacing-16) 0 0;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-12);
        }

        .footer-section h3 {
          color: var(--primary-green);
          margin-bottom: var(--spacing-2);
        }

        .footer-section h4 {
          color: var(--white);
          margin-bottom: var(--spacing-4);
          font-size: var(--font-size-lg);
        }

        .tagline {
          color: var(--gray-400);
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-4);
        }

        .footer-section p {
          color: var(--gray-300);
          line-height: 1.6;
          margin-bottom: var(--spacing-6);
        }

        .social-links {
          display: flex;
          gap: var(--spacing-4);
        }

        .social-links a {
          background: var(--gray-800);
          color: var(--gray-300);
          padding: var(--spacing-2);
          border-radius: var(--radius-md);
          transition: all 0.2s ease;
        }

        .social-links a:hover {
          background: var(--primary-green);
          color: var(--white);
        }

        .footer-section ul {
          list-style: none;
        }

        .footer-section ul li {
          margin-bottom: var(--spacing-2);
        }

        .footer-section ul li a {
          color: var(--gray-300);
          transition: color 0.2s ease;
        }

        .footer-section ul li a:hover {
          color: var(--primary-green);
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-3);
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-2);
          color: var(--gray-300);
        }

        .contact-item svg {
          color: var(--primary-green);
          margin-top: 2px;
          flex-shrink: 0;
        }

        .footer-bottom {
          border-top: 1px solid var(--gray-700);
          padding: var(--spacing-6) 0;
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-bottom p {
          color: var(--gray-400);
          margin: 0;
        }

        .footer-links {
          display: flex;
          gap: var(--spacing-6);
        }

        .footer-links a {
          color: var(--gray-400);
          font-size: var(--font-size-sm);
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: var(--primary-green);
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-8);
            text-align: center;
          }

          .footer-bottom-content {
            flex-direction: column;
            gap: var(--spacing-4);
            text-align: center;
          }

          .footer-links {
            flex-direction: column;
            gap: var(--spacing-2);
          }

          .social-links {
            justify-content: center;
          }

          .contact-info {
            align-items: center;
          }

          .contact-item {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;