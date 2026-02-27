import React from 'react';
import { CheckCircle, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import driving school images
import img1 from '../assets/images/IMG_2046.JPG';
import img2 from '../assets/images/IMG_2047.JPG';
import img3 from '../assets/images/IMG_2048.JPG';
import img4 from '../assets/images/IMG_2049.JPG';
import logo from '../assets/images/logo.png';

const Hero = () => {
  const images = [img1, img2, img3, img4];

  // Static stats values (no animation)
  const stats = {
    students: 1000,
    passRate: 95,
    experience: 10
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="main-content">
              <div className="hero-logo-section">
                <img src={logo} alt="Roots Driving School Logo" className="hero-logo" />
              </div>
              <h1>Helping New Drivers Feel <span className="highlight">Confident &<br />Safe</span> Behind the Wheel</h1>

              <div className="features-list glass-card">
                <div className="feature">
                  <CheckCircle className="check-icon" />
                  <span>MTO Certified & Approved</span>
                </div>
                <div className="feature">
                  <CheckCircle className="check-icon" />
                  <span>Online & In-Car Training Available</span>
                </div>
                <div className="feature">
                  <CheckCircle className="check-icon" />
                  <span>24/7 Online Booking System</span>
                </div>
                <div className="feature">
                  <CheckCircle className="check-icon" />
                  <span>Insurance Discount Eligible</span>
                </div>
              </div>
            </div>

          </div>

          <div className="hero-cta-section">
            <div className="cta-container">
              <div className="cta-header">
                <h3>Ready to Start Driving?</h3>
                <p>Join 1,000+ successful graduates who chose Roots Driving School</p>
              </div>

              <div className="cta-buttons">
                <Link to="/book" className="cta-primary">
                  <div className="cta-content">
                    <span className="cta-title">Get Started</span>
                    <span className="cta-subtitle">Book your driving lesson</span>
                  </div>
                  <div className="cta-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>

                <Link to="/packages" className="cta-secondary">
                  <div className="cta-content">
                    <span className="cta-title">Explore Packages</span>
                    <span className="cta-subtitle">Find the perfect plan</span>
                  </div>
                  <div className="cta-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
              </div>

              <div className="trust-indicators">
                <div className="trust-item">
                  <span className="trust-number">95%</span>
                  <span className="trust-label">Pass Rate</span>
                </div>
                <div className="trust-item">
                  <span className="trust-number">10+</span>
                  <span className="trust-label">Years Experience</span>
                </div>
                <div className="trust-item">
                  <span className="trust-number">MTO</span>
                  <span className="trust-label">Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Curved Road from Top-Left to Bottom-Right */}
        <div className="curved-road">
          <svg className="road-path" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Road surface with gradient */}
            <defs>
              <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.12)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
              </linearGradient>
              <linearGradient id="centerLineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.4)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.6)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.4)" />
              </linearGradient>
            </defs>

            {/* Main road surface */}
            <path
              d="M -5 -5 Q 20 30 45 50 Q 70 70 105 105"
              stroke="url(#roadGradient)"
              strokeWidth="8"
              fill="none"
              opacity="0.5"
            />

            {/* Center line dashes */}
            <path
              d="M -5 -5 Q 20 30 45 50 Q 70 70 105 105"
              stroke="url(#centerLineGradient)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="6,4"
              strokeLinecap="round"
            />

            {/* Intersecting road from bottom right to top right */}
            <path
              d="M 85 95 Q 90 75 95 55 Q 100 35 105 15"
              stroke="url(#roadGradient)"
              strokeWidth="6"
              fill="none"
              opacity="0.4"
            />

            {/* Intersecting road center line */}
            <path
              d="M 85 95 Q 90 75 95 55 Q 100 35 105 15"
              stroke="url(#centerLineGradient)"
              strokeWidth="0.8"
              fill="none"
              strokeDasharray="4,3"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>

          {/* Animated vehicles/lights along the curve */}
          <div className="road-light light-1"></div>
          <div className="road-light light-2"></div>
          <div className="road-light light-3"></div>
          <div className="road-light light-4"></div>

          {/* Animated lights on intersecting road */}
          <div className="road-light intersect-light-1"></div>
          <div className="road-light intersect-light-2"></div>
        </div>

        {/* Animated Road Lines */}
        <div className="road-lines">
          <div className="road-line line-1"></div>
          <div className="road-line line-2"></div>
          <div className="road-line line-3"></div>
        </div>

        {/* Steering Wheel Decorations */}
        <div className="steering-wheel-decoration main-wheel">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
            <circle cx="30" cy="30" r="20" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
            <circle cx="30" cy="30" r="8" fill="rgba(255,255,255,0.1)"/>
            <path d="M30 10V18M30 42V50M10 30H18M42 30H50" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="steering-wheel-decoration secondary-wheel-1">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
            <circle cx="20" cy="20" r="5" fill="rgba(255,255,255,0.08)"/>
            <path d="M20 5V11M20 29V35M5 20H11M29 20H35" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="steering-wheel-decoration secondary-wheel-2">
          <svg width="35" height="35" viewBox="0 0 35 35" fill="none">
            <circle cx="17.5" cy="17.5" r="16" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
            <circle cx="17.5" cy="17.5" r="10" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            <circle cx="17.5" cy="17.5" r="4" fill="rgba(255,255,255,0.06)"/>
            <path d="M17.5 3V8M17.5 27V32M3 17.5H8M27 17.5H32" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="steering-wheel-decoration accent-wheel-1">
          <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
            <circle cx="12.5" cy="12.5" r="11" stroke="rgba(251,191,36,0.15)" strokeWidth="1"/>
            <circle cx="12.5" cy="12.5" r="7" stroke="rgba(251,191,36,0.2)" strokeWidth="1"/>
            <circle cx="12.5" cy="12.5" r="3" fill="rgba(251,191,36,0.1)"/>
          </svg>
        </div>

        <div className="steering-wheel-decoration accent-wheel-2">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="13" stroke="rgba(34,197,94,0.12)" strokeWidth="1"/>
            <circle cx="15" cy="15" r="8" stroke="rgba(34,197,94,0.18)" strokeWidth="1"/>
            <circle cx="15" cy="15" r="3.5" fill="rgba(34,197,94,0.08)"/>
          </svg>
        </div>

      </div>

      <style jsx>{`
        .hero {
          background: linear-gradient(135deg, #047857 0%, #064e3b 25%, #052e16 50%, #0f172a 75%, #020617 100%);
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
          padding: var(--spacing-20) 0 var(--spacing-24);
          min-height: 85vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
          animation: float 20s ease-in-out infinite;
          z-index: 0;
        }

        .hero::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            45deg,
            rgba(255, 255, 255, 0.02) 0%,
            transparent 25%,
            rgba(255, 255, 255, 0.05) 50%,
            transparent 75%,
            rgba(255, 255, 255, 0.02) 100%
          );
          z-index: 1;
          pointer-events: none;
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          33% {
            transform: translate(30px, -30px) rotate(120deg);
          }
          66% {
            transform: translate(-20px, 20px) rotate(240deg);
          }
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 0.65fr;
          gap: var(--spacing-16);
          position: relative;
          z-index: 2;
          width: 100%;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }

        .hero-text {
          display: flex;
          flex-direction: column;
        }

        .main-content {
          margin-bottom: var(--spacing-8);
        }

        .hero-logo-section {
          display: flex;
          justify-content: flex-start;
          margin-bottom: var(--spacing-10);
        }

        .hero-logo {
          max-width: 360px;
          height: auto;
          filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.25));
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0.95;
        }

        .hero-logo:hover {
          transform: scale(1.02);
          filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.35));
          opacity: 1;
        }

        .hero-cta-section {
          align-self: start;
          margin-top: 0;
        }

        /* Modern Glassmorphism Effects */
        .glass-card {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-6);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .glass-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.15),
            transparent
          );
          transition: left 0.6s ease;
        }

        .glass-card:hover::before {
          left: 100%;
        }

        .glass-card:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: translateY(-6px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.18),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.35);
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-2);
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          color: var(--white);
          padding: var(--spacing-3) var(--spacing-6);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin-bottom: var(--spacing-6);
          border: 1px solid rgba(255, 255, 255, 0.35);
          box-shadow:
            0 4px 16px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          transition: all 0.3s ease;
        }

        .badge:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: translateY(-1px);
          box-shadow:
            0 6px 20px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .star-icon {
          color: #fbbf24;
        }

        .hero h1 {
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 800;
          background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 50%, #ffffff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1.2;
          margin-bottom: var(--spacing-8);
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          letter-spacing: -0.025em;
          text-align: left;
        }

        .highlight {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
        }

        .hero-description {
          font-size: var(--font-size-xl);
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: var(--spacing-6);
          line-height: 1.6;
          font-weight: 500;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .features-list {
          display: grid;
          gap: var(--spacing-3);
          margin-bottom: var(--spacing-8);
        }

        .feature {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          padding: var(--spacing-1) 0;
        }

        .check-icon {
          color: var(--white);
          flex-shrink: 0;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
        }

        .feature span {
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
          font-size: var(--font-size-sm);
          line-height: 1.4;
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-8);
        }

        /* Enhanced Modern CTA Buttons */
        .modern-cta {
          background: linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #059669 100%);
          border: none;
          box-shadow:
            0 8px 32px rgba(34, 197, 94, 0.35),
            0 4px 16px rgba(5, 150, 105, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          transform: perspective(1000px) rotateX(0deg);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .modern-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }

        .modern-cta:hover::before {
          left: 100%;
        }

        .modern-cta:hover {
          transform: perspective(1000px) rotateX(-8deg) translateY(-6px);
          box-shadow:
            0 16px 56px rgba(34, 197, 94, 0.45),
            0 8px 24px rgba(5, 150, 105, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          background: linear-gradient(135deg, #15dd72 0%, #0d8f47 50%, #047857 100%);
        }

        .modern-cta .cta-icon {
          transition: transform 0.3s ease;
        }

        .modern-cta:hover .cta-icon {
          transform: translateX(4px);
        }

        .modern-cta-secondary {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.35);
          color: white;
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .modern-cta-secondary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .modern-cta-secondary:hover::before {
          left: 100%;
        }

        .modern-cta-secondary:hover {
          background: rgba(255, 255, 255, 0.22);
          transform: translateY(-4px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.18),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.45);
        }


        .stat-number {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--white);
          line-height: 1;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.2));
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: rgba(255, 255, 255, 0.95);
          font-weight: 500;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        }

        .hero-cta-section {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          height: fit-content;
        }

        .cta-container {
          width: 100%;
          max-width: 460px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: var(--radius-2xl);
          position: relative;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          padding: var(--spacing-10);
          animation: breathe 4s ease-in-out infinite;
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .cta-container:hover {
          transform: translateY(-4px);
        }

        .cta-header {
          text-align: center;
          margin-bottom: var(--spacing-10);
        }

        .cta-header h3 {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--white);
          margin-bottom: var(--spacing-3);
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          line-height: 1.2;
        }

        .cta-header p {
          font-size: var(--font-size-sm);
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
          line-height: 1.4;
        }

        .cta-buttons {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-5);
          margin-bottom: var(--spacing-10);
        }

        .cta-primary,
        .cta-secondary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-5);
          border-radius: 6px;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .cta-primary {
          background: rgba(22, 163, 74, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: var(--white);
          box-shadow:
            0 8px 32px rgba(22, 163, 74, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .cta-primary:hover {
          background: rgba(22, 163, 74, 0.95);
          transform: translateY(-2px);
          box-shadow:
            0 12px 40px rgba(22, 163, 74, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.3);
          color: var(--white);
        }

        .cta-secondary {
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: var(--white);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }

        .cta-secondary:hover {
          background: rgba(255, 255, 255, 0.22);
          transform: translateY(-2px);
          box-shadow:
            0 12px 40px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          border-color: rgba(255, 255, 255, 0.35);
          color: var(--white);
        }

        .cta-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .cta-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          margin-bottom: 2px;
        }

        .cta-subtitle {
          font-size: var(--font-size-sm);
          opacity: 0.85;
          font-weight: 400;
        }

        .cta-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-lg);
          background: rgba(255, 255, 255, 0.15);
          transition: all 0.3s ease;
        }

        .cta-primary .cta-icon {
          background: rgba(255, 255, 255, 0.2);
        }

        .cta-primary:hover .cta-icon,
        .cta-secondary:hover .cta-icon {
          transform: translateX(4px);
          background: rgba(255, 255, 255, 0.25);
        }

        @keyframes breathe {
          0%, 100% {
            transform: scale(1);
            box-shadow:
              0 24px 80px rgba(0, 0, 0, 0.25),
              0 8px 32px rgba(0, 0, 0, 0.15),
              inset 0 1px 0 rgba(255, 255, 255, 0.2);
          }
          50% {
            transform: scale(1.02);
            box-shadow:
              0 28px 90px rgba(0, 0, 0, 0.3),
              0 12px 40px rgba(0, 0, 0, 0.2),
              inset 0 1px 0 rgba(255, 255, 255, 0.25);
          }
        }


        .trust-indicators {
          display: flex;
          justify-content: space-between;
          gap: var(--spacing-4);
          padding-top: var(--spacing-6);
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .trust-item {
          text-align: center;
          flex: 1;
        }

        .trust-number {
          display: block;
          font-size: var(--font-size-lg);
          font-weight: 700;
          color: var(--white);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        }

        .trust-label {
          font-size: var(--font-size-xs);
          color: rgba(255, 255, 255, 0.75);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .hero {
            padding: var(--spacing-12) 0 var(--spacing-16);
            min-height: auto;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-12);
            text-align: center;
            align-items: flex-start;
          }

          .hero h1 {
            font-size: var(--font-size-4xl);
          }

          .hero-description {
            font-size: var(--font-size-lg);
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .stats {
            justify-content: center;
          }

          .cta-container {
            max-width: 100%;
            padding: var(--spacing-6);
          }

          .cta-header h3 {
            font-size: var(--font-size-xl);
          }

          .cta-header p {
            font-size: var(--font-size-xs);
          }

          .hero-logo-section {
            margin-bottom: var(--spacing-8);
            justify-content: center;
          }

          .hero-logo {
            max-width: 280px;
          }

          .cta-container {
            max-width: 100%;
            padding: var(--spacing-8);
          }

          .trust-indicators {
            flex-direction: column;
            gap: var(--spacing-4);
          }

          .trust-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            text-align: left;
          }

          .trust-number {
            font-size: var(--font-size-base);
          }
        }

        @media (max-width: 480px) {
          .hero-actions {
            width: 100%;
          }

          .btn-large {
            width: 100%;
            justify-content: center;
          }

          .stats {
            flex-direction: column;
            gap: var(--spacing-4);
          }
        }



        /* Curved Road from Top-Left to Bottom-Right */
        .curved-road {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        .road-path {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.6;
        }

        .road-light {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          animation: moveAlongRoad 12s ease-in-out infinite;
        }

        .light-1 {
          background: rgba(255, 215, 0, 0.8);
          color: rgba(255, 215, 0, 0.8);
          animation-delay: 0s;
        }

        .light-2 {
          background: rgba(255, 255, 255, 0.7);
          color: rgba(255, 255, 255, 0.7);
          animation-delay: 3s;
        }

        .light-3 {
          background: rgba(34, 197, 94, 0.6);
          color: rgba(34, 197, 94, 0.6);
          animation-delay: 6s;
        }

        .light-4 {
          background: rgba(59, 130, 246, 0.5);
          color: rgba(59, 130, 246, 0.5);
          animation-delay: 9s;
        }

        .intersect-light-1 {
          background: rgba(255, 255, 255, 0.6);
          color: rgba(255, 255, 255, 0.6);
          animation: moveAlongIntersectRoad 8s ease-in-out infinite;
          animation-delay: 0s;
        }

        .intersect-light-2 {
          background: rgba(251, 191, 36, 0.7);
          color: rgba(251, 191, 36, 0.7);
          animation: moveAlongIntersectRoadReverse 8s ease-in-out infinite;
          animation-delay: 2s;
        }

        @keyframes moveAlongRoad {
          0% {
            top: -3%;
            left: -4%;
            opacity: 0;
            transform: scale(0.5);
          }
          10% {
            opacity: 1;
            transform: scale(1);
          }
          25% {
            top: 18%;
            left: 12%;
          }
          50% {
            top: 42%;
            left: 37%;
          }
          75% {
            top: 67%;
            left: 62%;
          }
          90% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            top: 104%;
            left: 104%;
            opacity: 0;
            transform: scale(0.5);
          }
        }

        @keyframes moveAlongIntersectRoad {
          0% {
            top: 99%;
            left: 81%;
            opacity: 0;
            transform: scale(0.5);
          }
          10% {
            opacity: 1;
            transform: scale(1);
          }
          25% {
            top: 79%;
            left: 86%;
          }
          50% {
            top: 59%;
            left: 91%;
          }
          75% {
            top: 39%;
            left: 96%;
          }
          90% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            top: 19%;
            left: 101%;
            opacity: 0;
            transform: scale(0.5);
          }
        }

        @keyframes moveAlongIntersectRoadReverse {
          0% {
            top: 11%;
            left: 109%;
            opacity: 0;
            transform: scale(0.5);
          }
          10% {
            opacity: 1;
            transform: scale(1);
          }
          25% {
            top: 31%;
            left: 104%;
          }
          50% {
            top: 51%;
            left: 99%;
          }
          75% {
            top: 71%;
            left: 94%;
          }
          90% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            top: 91%;
            left: 89%;
            opacity: 0;
            transform: scale(0.5);
          }
        }

        /* Animated Road Lines */
        .road-lines {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 100px;
          pointer-events: none;
        }

        .road-line {
          position: absolute;
          height: 2px;
          background: rgba(255, 255, 255, 0.3);
          animation: roadFlow 8s linear infinite;
        }

        .line-1 {
          bottom: 20px;
          width: 60px;
          animation-delay: 0s;
        }

        .line-2 {
          bottom: 40px;
          width: 80px;
          animation-delay: 2s;
        }

        .line-3 {
          bottom: 60px;
          width: 100px;
          animation-delay: 4s;
        }

        @keyframes roadFlow {
          0% { left: -100px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }

        /* Steering Wheel Decorations */
        .steering-wheel-decoration {
          position: absolute;
          pointer-events: none;
          opacity: 0.6;
        }

        .main-wheel {
          top: 10%;
          right: 5%;
          animation: rotateWheel 20s linear infinite;
        }

        .secondary-wheel-1 {
          top: 25%;
          left: 8%;
          opacity: 0.4;
          animation: rotateWheelReverse 25s linear infinite;
        }

        .secondary-wheel-2 {
          bottom: 15%;
          right: 15%;
          opacity: 0.3;
          animation: rotateWheel 30s linear infinite;
        }

        .accent-wheel-1 {
          top: 45%;
          left: 12%;
          opacity: 0.5;
          animation: rotateWheelSlow 40s linear infinite;
        }

        .accent-wheel-2 {
          top: 65%;
          right: 8%;
          opacity: 0.4;
          animation: rotateWheelReverse 35s linear infinite;
        }

        @keyframes rotateWheel {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rotateWheelReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes rotateWheelSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(180deg); }
        }

        /* Responsive adjustments for animations */
        @media (max-width: 768px) {
          .main-wheel {
            top: 5%;
            right: 2%;
            transform: scale(0.8);
          }

          .secondary-wheel-1 {
            top: 20%;
            left: 5%;
            transform: scale(0.7);
          }

          .secondary-wheel-2 {
            bottom: 10%;
            right: 10%;
            transform: scale(0.6);
          }

          .accent-wheel-1 {
            top: 40%;
            left: 8%;
            transform: scale(0.5);
          }

          .accent-wheel-2 {
            top: 60%;
            right: 5%;
            transform: scale(0.6);
          }

          .road-lines {
            height: 60px;
          }
        }

        @media (max-width: 480px) {
          .secondary-wheel-1,
          .secondary-wheel-2 {
            display: none;
          }

          .accent-wheel-1,
          .accent-wheel-2 {
            transform: scale(0.4);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .road-line,
          .steering-wheel-decoration,
          .road-light {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;