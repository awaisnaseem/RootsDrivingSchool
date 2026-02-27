import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    // Immediately scroll to top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    navigate('/');

    // Multiple aggressive scroll attempts
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 0);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 10);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 50);

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleServicesClick = (e) => {
    e.preventDefault();
    const currentPath = window.location.pathname;

    if (currentPath === '/') {
      // If already on home page, just scroll to services
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If on different page, navigate to home then scroll to services
      navigate('/');
      setTimeout(() => {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    const currentPath = window.location.pathname;

    if (currentPath === '/') {
      // If already on home page, just scroll to about
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If on different page, navigate to home then scroll to about
      navigate('/');
      setTimeout(() => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const currentPath = window.location.pathname;

    if (currentPath === '/') {
      // If already on home page, just scroll to contact
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If on different page, navigate to home then scroll to contact
      navigate('/');
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleInstructorsClick = (e) => {
    e.preventDefault();

    // Immediate scroll to top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    navigate('/instructors');

    // Multiple aggressive scroll attempts
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 0);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 10);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 50);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 100);

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const closeMenu = () => {
    // Scroll to top when navigating to other pages
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';

    // Additional scroll attempts to ensure it works
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 0);

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 50);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo-container">
              <div className="logo" onClick={handleHomeClick} style={{ cursor: 'pointer' }}>
                <img src={logo} alt="Roots Driving School" className="logo-image" />
              </div>
            </div>

            <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <a href="/" onClick={handleHomeClick}>Home</a>
              <a href="#services" onClick={handleServicesClick}>Services</a>
              <Link to="/packages" onClick={closeMenu}>Packages</Link>
              <a href="/instructors" onClick={handleInstructorsClick}>Instructors</a>
              <a href="#about" onClick={handleAboutClick}>About</a>
              <a href="#contact" onClick={handleContactClick}>Contact</a>
              <Link to="/book" className="btn btn-primary mobile-book-btn" onClick={closeMenu}>
                Book Now
              </Link>
            </div>

            <div className="nav-actions">
              <Link to="/book" className="btn btn-primary">
                Book Now
              </Link>
              <button className="menu-toggle" onClick={toggleMenu}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(220, 220, 225, 0.85);
          backdrop-filter: saturate(180%) blur(20px);
          -webkit-backdrop-filter: saturate(180%) blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          padding: 0 env(safe-area-inset-right) 0 env(safe-area-inset-left);
        }

        .navbar {
          padding: 0;
          height: 52px;
          display: flex;
          align-items: center;
        }

        .nav-content {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 100%;
          padding: 0 var(--spacing-4);
          position: relative;
        }

        .logo-container {
          position: absolute;
          left: calc(50% - 600px + var(--spacing-4));
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.2s ease;
          padding: 0;
        }

        .logo-image {
          height: 36px;
          width: auto;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
          transition: all 0.2s ease;
        }

        .logo-image:hover {
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15));
          transform: scale(1.02);
        }

        .tagline {
          font-size: 11px;
          color: rgba(29, 29, 31, 0.68);
          font-weight: 400;
          margin-top: 0;
          transition: color 0.2s ease;
          letter-spacing: 0.02em;
          line-height: 1.1;
        }

        .logo:hover .tagline {
          color: rgba(29, 29, 31, 0.88);
        }

        .nav-menu {
          display: flex;
          gap: var(--spacing-10);
          align-items: center;
          margin-left: 280px;
        }

        .nav-menu a {
          font-size: 14px;
          font-weight: 400;
          color: rgba(29, 29, 31, 0.88);
          transition: color 0.15s ease;
          position: relative;
          text-decoration: none;
          padding: var(--spacing-3) var(--spacing-4);
          border-radius: 6px;
          letter-spacing: -0.008em;
        }

        .nav-menu a:hover,
        .nav-menu a:focus {
          color: rgba(29, 29, 31, 1);
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transform: translateY(-1px);
        }

        .nav-menu a:active {
          background: rgba(0, 0, 0, 0.08);
          transform: scale(0.98);
        }

        .nav-actions {
          position: absolute;
          right: -8px;
          display: flex;
          align-items: center;
          gap: var(--spacing-6);
          margin-left: var(--spacing-6);
        }

        .nav-actions .btn {
          font-size: 14px;
          font-weight: 400;
          padding: 8px 16px;
          border-radius: 20px;
          background: rgba(22, 163, 74, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          letter-spacing: -0.008em;
          box-shadow: 0 4px 16px rgba(22, 163, 74, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .nav-actions .btn:hover {
          background: rgba(22, 163, 74, 0.95);
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(22, 163, 74, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4);
          color: white;
          border-color: rgba(255, 255, 255, 0.3);
        }

        .nav-actions .btn:active {
          transform: translateY(0);
          box-shadow: 0 2px 16px rgba(22, 163, 74, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);
          background: rgba(22, 163, 74, 0.9);
        }

        .menu-toggle {
          display: none;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          color: rgba(29, 29, 31, 0.88);
          transition: all 0.15s ease;
          padding: 12px;
          border-radius: 8px;
          width: 48px;
          height: 48px;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .menu-toggle:hover,
        .menu-toggle:focus {
          color: var(--primary-green);
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(22, 163, 74, 0.3);
          transform: scale(1.05);
        }

        .menu-toggle:active {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(0.95);
          border-color: rgba(22, 163, 74, 0.4);
        }

        .mobile-book-btn {
          display: none;
        }

        /* Respect reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          .header,
          .nav-menu a,
          .tagline,
          .menu-toggle,
          .nav-menu a::after {
            transition: none;
          }
        }

        @media (max-width: 768px) {
          .nav-content {
            padding: 0 var(--spacing-4);
            justify-content: space-between;
            display: flex;
            flex-direction: row;
            align-items: center;
          }

          .logo-container {
            position: relative;
            left: 0;
            transform: none;
            flex: 0 0 auto;
            order: 1;
          }

          .logo {
            justify-content: flex-start;
          }

          .logo-image {
            height: 32px;
          }

          .tagline {
            font-size: 10px;
          }

          .nav-menu {
            order: 2;
          }

          .nav-menu {
            position: fixed;
            top: 52px;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: saturate(180%) blur(20px);
            -webkit-backdrop-filter: saturate(180%) blur(20px);
            flex-direction: column;
            padding: var(--spacing-4);
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            gap: 0;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            z-index: 1000;
            max-height: calc(100vh - 52px);
            overflow-y: auto;
            margin-left: 0;
          }

          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }

          .nav-menu a:not(.mobile-book-btn) {
            padding: 14px 20px;
            border-radius: 8px;
            width: 100%;
            text-align: left;
            font-size: 16px;
            font-weight: 500;
            background: transparent;
            margin-bottom: 2px;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            text-decoration: none;
            color: rgba(29, 29, 31, 0.92);
            border: none;
            min-height: 48px;
          }

          .nav-menu a:not(.mobile-book-btn):hover,
          .nav-menu a:not(.mobile-book-btn):active {
            background: rgba(22, 163, 74, 0.08);
            color: var(--primary-green);
            transform: translateX(4px);
          }

          .nav-menu a:not(.mobile-book-btn):last-of-type {
            margin-bottom: 0;
          }

          .menu-toggle {
            display: flex;
            margin-left: 0;
          }

          .nav-actions {
            position: relative;
            margin-left: auto;
            display: flex;
            align-items: center;
            order: 3;
            right: 0;
          }

          .nav-actions .btn {
            display: none;
          }

          .mobile-book-btn {
            display: flex;
            margin-top: var(--spacing-4);
            padding: 14px 24px;
            border: none !important;
            border-radius: 10px;
            background: linear-gradient(135deg, var(--primary-green) 0%, rgba(22, 163, 74, 0.9) 100%);
            color: white;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
            transition: all 0.2s ease;
            text-decoration: none;
            min-height: 50px;
            align-items: center;
            justify-content: center;
            text-align: center;
          }

          .mobile-book-btn:hover,
          .mobile-book-btn:active {
            background: linear-gradient(135deg, rgba(22, 163, 74, 0.95) 0%, rgba(22, 163, 74, 0.85) 100%);
            transform: translateY(-1px);
            box-shadow: 0 6px 16px rgba(22, 163, 74, 0.4);
          }

          /* Disable transitions on mobile for reduced motion */
          @media (prefers-reduced-motion: reduce) {
            .nav-menu,
            .nav-menu a,
            .mobile-book-btn {
              transition: none;
            }
          }
        }
      `}</style>
    </header>
  );
};

export default Header;