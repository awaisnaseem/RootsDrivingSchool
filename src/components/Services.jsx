import React from 'react';
import { Users, Award, DollarSign, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import driving school images
import img1 from '../assets/images/IMG_2046.JPG';
import img2 from '../assets/images/IMG_2047.JPG';
import img3 from '../assets/images/IMG_2048.JPG';
import img4 from '../assets/images/IMG_2049.JPG';

const Services = () => {
  const images = [img1, img2, img3, img4];
  const services = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M6 28H12L14 26H26L28 28H34C35.1 28 36 27.1 36 26V14C36 12.9 35.1 12 34 12H28L26 10H14L12 12H6C4.9 12 4 12.9 4 14V26C4 27.1 4.9 28 6 28Z" fill="currentColor" opacity="0.9"/>
          <circle cx="13" cy="28" r="3" fill="currentColor" opacity="0.7"/>
          <circle cx="27" cy="28" r="3" fill="currentColor" opacity="0.7"/>
          <path d="M16 20L18 18L22 22L24 20" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="20" cy="18" r="1.5" fill="white"/>
        </svg>
      ),
      title: "Individual In-Car Lessons",
      description: "Flexible in-car training packages for G1 to G2 and G2 to G license progression.",
      features: ["2-6 Hour Packages Available", "Road Test Preparation", "Experienced Instructors", "Flexible Scheduling"],
      price: "From $99",
      popular: false
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="16" fill="currentColor" opacity="0.9"/>
          <circle cx="20" cy="20" r="12" fill="none" stroke="white" strokeWidth="2"/>
          <circle cx="20" cy="20" r="4" fill="white"/>
          <path d="M20 8V12M20 28V32M8 20H12M28 20H32" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M14 14L16 16M24 24L26 26M26 14L24 16M16 24L14 26" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="18" y="18" width="4" height="4" rx="1" fill="currentColor"/>
        </svg>
      ),
      title: "Beginner Driver Education (BDE)",
      description: "Complete MTO certified course with 30 hours online training and 10 hours in-car lessons. Get up to 20% off your auto insurance!",
      features: ["30 Hours Online Training", "10 Hours In-Car Training", "MTO Certification", "Get G2 in 8 months instead of 1 year"],
      price: "From $650",
      popular: false
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M8 32L12 28H28L32 32V36C32 37.1 31.1 38 30 38H10C8.9 38 8 37.1 8 36V32Z" fill="currentColor" opacity="0.9"/>
          <rect x="10" y="8" width="20" height="24" rx="2" fill="currentColor" opacity="0.7"/>
          <rect x="12" y="10" width="16" height="20" rx="1" fill="white"/>
          <path d="M16 14H24M16 18H24M16 22H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="26" cy="12" r="2" fill="currentColor"/>
          <path d="M24 10L28 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      title: "Refresher Program",
      description: "Designed for licensed drivers who want to update their driving knowledge and sharpen their skills.",
      features: ["Latest Traffic Laws", "Safe Driving Practices", "Defensive Techniques", "Confidence Building"],
      price: "Contact Us",
      popular: false
    }
  ];


  return (
    <section id="services" className="services section">
      <div className="container">
        {/* Student Success Stories */}
        <div className="student-success-section">
          <div className="success-gallery">
            <div className="slideshow-header">
              <h3>Student Success Stories</h3>
              <p>Real graduates, real results from Roots Driving School</p>
            </div>

            <div className="success-images-container">
              <div className="success-images-track">
                {[...images, ...images].map((image, index) => (
                  <div key={index} className="success-image-card">
                    <img
                      src={image}
                      alt={`Graduate success story ${(index % images.length) + 1}`}
                      className="success-image"
                    />
                    <div className="success-overlay">
                      <div className="success-badge">
                        ✓ Passed
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="services-section-container glass-section">
          <div className="section-header text-center">
            <h2>Our Driving Services</h2>
            <p>Choose from our comprehensive range of driving lessons designed to meet your specific needs and experience level.</p>
          </div>

          <div className="services-grid grid grid-3">
          {services.map((service, index) => (
              <div key={index} className="service-card card">

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <div className="service-price">
                <span className="price">{service.price}</span>
                <span className="price-unit">per lesson</span>
              </div>

              <Link to="/book" className="btn btn-primary">
                Get Started
              </Link>
              </div>
          ))}
          </div>
        </div>

        {/* Animated License Progress Journey */}
        <div className="license-journey-section glass-section">
          <div className="section-header text-center">
            <h3>Your Driving Journey</h3>
            <p>Follow the path from beginner to fully licensed driver</p>
          </div>

          <div className="journey-path">
            <div className="journey-step step-1">
              <div className="step-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="8" width="20" height="16" rx="2" fill="currentColor"/>
                  <rect x="8" y="10" width="16" height="12" rx="1" fill="white"/>
                  <text x="16" y="18" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">G1</text>
                </svg>
              </div>
              <h4>Get Your G1</h4>
              <p>Written test at DriveTest center</p>
            </div>

            <div className="journey-road road-1">
              <div className="road-line"></div>
              <div className="moving-car car-journey-1">
                <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                  <path d="M3 11H6L7 9H17L18 11H21C22.1 11 23 10.1 23 9V5C23 3.9 22.1 3 21 3H18L17 1H7L6 3H3C1.9 3 1 3.9 1 5V9C1 10.1 1.9 11 3 11Z" fill="currentColor"/>
                  <circle cx="7" cy="11" r="1.5" fill="white"/>
                  <circle cx="17" cy="11" r="1.5" fill="white"/>
                </svg>
              </div>
            </div>

            <div className="journey-step step-2">
              <div className="step-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="8" width="20" height="16" rx="2" fill="currentColor"/>
                  <rect x="8" y="10" width="16" height="12" rx="1" fill="white"/>
                  <text x="16" y="18" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">G2</text>
                </svg>
              </div>
              <h4>Earn Your G2</h4>
              <p>Road test + in-car training</p>
            </div>

            <div className="journey-road road-2">
              <div className="road-line"></div>
              <div className="moving-car car-journey-2">
                <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                  <path d="M3 11H6L7 9H17L18 11H21C22.1 11 23 10.1 23 9V5C23 3.9 22.1 3 21 3H18L17 1H7L6 3H3C1.9 3 1 3.9 1 5V9C1 10.1 1.9 11 3 11Z" fill="currentColor"/>
                  <circle cx="7" cy="11" r="1.5" fill="white"/>
                  <circle cx="17" cy="11" r="1.5" fill="white"/>
                </svg>
              </div>
            </div>

            <div className="journey-step step-3">
              <div className="step-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="8" width="20" height="16" rx="2" fill="currentColor"/>
                  <rect x="8" y="10" width="16" height="12" rx="1" fill="white"/>
                  <text x="16" y="18" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">G</text>
                  <circle cx="24" cy="8" r="4" fill="gold"/>
                  <path d="M22 8L23 9L26 6" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4>Full G License</h4>
              <p>Complete freedom to drive!</p>
            </div>
          </div>
        </div>

        {/* View All Packages Section */}
        <div className="view-packages-section glass-section">
          <div className="section-header text-center">
            <h3>Training Packages</h3>
            <p>Comprehensive driving packages for every skill level - from G1 to full G license</p>
          </div>

          <div className="packages-preview">
            <div className="package-preview-grid">
              <div className="package-preview-item">
                <div className="preview-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="6" y="8" width="20" height="16" rx="2" fill="currentColor"/>
                    <rect x="8" y="10" width="16" height="12" rx="1" fill="white"/>
                    <text x="16" y="18" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">G1</text>
                  </svg>
                </div>
                <h4>G1 → G2 Packages</h4>
                <p>Individual lessons & BDE courses</p>
              </div>

              <div className="package-preview-item">
                <div className="preview-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="6" y="8" width="20" height="16" rx="2" fill="currentColor"/>
                    <rect x="8" y="10" width="16" height="12" rx="1" fill="white"/>
                    <text x="16" y="18" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">G2</text>
                  </svg>
                </div>
                <h4>G2 → G Packages</h4>
                <p>Advanced training options</p>
              </div>

              <div className="package-preview-item">
                <div className="preview-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 2L20 10H28L22 16L24 24L16 20L8 24L10 16L4 10H12L16 2Z" fill="currentColor"/>
                    <text x="16" y="18" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">55+</text>
                  </svg>
                </div>
                <h4>Senior Packages</h4>
                <p>Specialized refresher courses</p>
              </div>
            </div>

            <div className="view-packages-cta">
              <Link to="/packages" className="btn btn-primary btn-large">
                View All Packages
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <p className="cta-subtext">Explore detailed pricing, features, and special discounts</p>
            </div>
          </div>
        </div>

        {/* Meet Our Instructors Preview Section */}
        <div className="instructors-preview-section glass-section">
          <div className="section-header text-center">
            <h3>Meet Our Expert Instructors</h3>
            <p>Professional, certified, and dedicated to your success</p>
          </div>

          <div className="instructors-preview-grid">
            <div className="instructor-preview-card">
              <div className="instructor-preview-avatar">
                <div className="avatar-fallback">S</div>
              </div>
              <div className="instructor-preview-info">
                <h4>Sarah Johnson</h4>
                <p className="instructor-preview-title">Senior Instructor</p>
                <div className="instructor-preview-stats">
                  <span className="stat-badge">8 years</span>
                  <span className="stat-badge">95% success</span>
                </div>
                <div className="instructor-preview-car">
                  <span className="car-badge">Honda Civic 2023</span>
                </div>
              </div>
            </div>

            <div className="instructor-preview-card">
              <div className="instructor-preview-avatar">
                <div className="avatar-fallback">M</div>
              </div>
              <div className="instructor-preview-info">
                <h4>Michael Chen</h4>
                <p className="instructor-preview-title">Driving Instructor</p>
                <div className="instructor-preview-stats">
                  <span className="stat-badge">5 years</span>
                  <span className="stat-badge">92% success</span>
                </div>
                <div className="instructor-preview-car">
                  <span className="car-badge">Toyota Corolla 2022</span>
                </div>
              </div>
            </div>

            <div className="instructor-preview-card">
              <div className="instructor-preview-avatar">
                <div className="avatar-fallback">E</div>
              </div>
              <div className="instructor-preview-info">
                <h4>Emma Rodriguez</h4>
                <p className="instructor-preview-title">Driving Instructor</p>
                <div className="instructor-preview-stats">
                  <span className="stat-badge">6 years</span>
                  <span className="stat-badge">94% success</span>
                </div>
                <div className="instructor-preview-car">
                  <span className="car-badge">Nissan Sentra 2023</span>
                </div>
              </div>
            </div>
          </div>

          <div className="instructors-preview-cta">
            <Link to="/instructors" className="btn btn-primary btn-large">
              Meet All Instructors
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <p className="cta-subtext">Learn about their experience, certifications, and teaching styles</p>
          </div>
        </div>

        {/* Special Discounts Section */}
        <div className="discounts-section glass-section">
          <div className="section-header text-center">
            <h3>Special Discounts</h3>
            <p>Enjoy savings on us</p>
          </div>

          <div className="discounts-grid grid grid-1">
            <div className="discount-card card">
              <h4>Group Discount</h4>
              <p>Bring a friend and get a $25 cashback on all BDE Certificate courses.</p>
              <div className="discount-value">$25 Cashback</div>
            </div>
          </div>
        </div>

        <div className="why-choose-us glass-section">
          <h3 className="text-center">Why Choose Roots Driving School?</h3>
          <div className="benefits-grid grid grid-2">
            <div className="benefit">
              <Award className="benefit-icon" />
              <div>
                <h4>MTO Approved & Certified</h4>
                <p>We are approved by the Ministry of Transportation, guaranteeing quality education and insurance discounts.</p>
              </div>
            </div>
            <div className="benefit">
              <Calendar className="benefit-icon" />
              <div>
                <h4>24/7 Online Booking</h4>
                <p>Online lessons on your own pace and schedule. Book in-car lessons through our online system anytime.</p>
              </div>
            </div>
            <div className="benefit">
              <Users className="benefit-icon" />
              <div>
                <h4>Personalized Learning</h4>
                <p>We understand every student is different. Our structured lesson plans work with every student till their success.</p>
              </div>
            </div>
            <div className="benefit">
              <DollarSign className="benefit-icon" />
              <div>
                <h4>Special Discounts Available</h4>
                <p>Group discounts and special pricing for seniors. Payment plans available.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .services {
          background: var(--gray-50);
        }

        /* Student Success Section */
        .student-success-section {
          margin-bottom: var(--spacing-20);
        }

        /* Success Gallery */
        .success-gallery {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          position: relative;
        }

        .success-images-container {
          width: 100%;
          overflow: hidden;
          border-radius: var(--radius-lg);
          background: rgba(248, 250, 252, 0.8);
          padding: var(--spacing-4);
        }

        .success-images-track {
          display: flex;
          gap: var(--spacing-4);
          animation: successScroll 20s linear infinite;
        }

        @keyframes successScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .success-image-card {
          width: 200px;
          flex-shrink: 0;
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--white);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .success-image-card:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .success-image {
          width: 100%;
          height: 160px;
          object-fit: cover;
          transition: all 0.3s ease;
        }

        .success-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(22, 163, 74, 0.1) 0%,
            rgba(34, 197, 94, 0.2) 100%
          );
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .success-image-card:hover .success-overlay {
          opacity: 1;
        }

        .success-badge {
          background: var(--white);
          color: var(--primary-green);
          padding: var(--spacing-2) var(--spacing-4);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: var(--font-size-sm);
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
          border: 2px solid var(--primary-green);
        }


        .slideshow-header {
          text-align: center;
          margin-bottom: var(--spacing-8);
        }

        .slideshow-header h3 {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: var(--spacing-3);
          line-height: 1.2;
        }

        .slideshow-header p {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          margin: 0;
          line-height: 1.5;
          font-weight: 500;
        }

        .slideshow-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          overflow: hidden;
          border-radius: var(--radius-2xl);
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          padding: var(--spacing-3);
          position: relative;
        }

        .slideshow-container::before {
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
          transition: left 0.8s ease;
        }

        .slideshow-container:hover::before {
          left: 100%;
        }

        .slideshow-track {
          display: flex;
          width: 200%;
          animation: infiniteScroll 18s linear infinite;
        }

        @keyframes infiniteScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .slide-item {
          width: 12.5%;
          flex-shrink: 0;
          padding: 0 var(--spacing-2);
          position: relative;
        }

        .slide-image {
          width: 100%;
          height: 260px;
          object-fit: cover;
          border-radius: var(--radius-lg);
          box-shadow:
            0 4px 16px rgba(0, 0, 0, 0.1),
            0 2px 4px rgba(0, 0, 0, 0.06);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          filter: brightness(1.02) contrast(1.02);
        }

        .slide-item:hover .slide-image {
          transform: scale(1.03) translateY(-1px);
          box-shadow:
            0 8px 24px rgba(0, 0, 0, 0.15),
            0 4px 8px rgba(0, 0, 0, 0.1);
          filter: brightness(1.05) contrast(1.05);
        }

        .slide-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(22, 163, 74, 0.3) 0%,
            rgba(16, 163, 74, 0.2) 50%,
            rgba(5, 150, 105, 0.3) 100%
          );
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s ease;
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
        }

        .slide-item:hover .slide-overlay {
          opacity: 1;
        }

        .success-badge {
          background: var(--white);
          color: var(--primary-green);
          padding: var(--spacing-3) var(--spacing-6);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: var(--font-size-base);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.25),
            0 4px 12px rgba(22, 163, 74, 0.3);
          transform: scale(0.85) rotate(-2deg);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .success-badge::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(22, 163, 74, 0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .slide-item:hover .success-badge {
          transform: scale(1) rotate(0deg);
        }

        .slide-item:hover .success-badge::before {
          left: 100%;
        }

        .slideshow-indicators {
          display: flex;
          justify-content: center;
          gap: var(--spacing-3);
          margin-top: var(--spacing-6);
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .indicator::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: var(--primary-green);
          border-radius: 50%;
          transition: all 0.3s ease;
          transform: translate(-50%, -50%);
        }

        .indicator.active {
          background: var(--primary-green);
          border-color: var(--primary-green);
          transform: scale(1.4);
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.4);
        }

        .indicator.active::before {
          width: 6px;
          height: 6px;
          background: var(--white);
        }

        .indicator:hover {
          background: rgba(22, 163, 74, 0.7);
          border-color: var(--primary-green);
          transform: scale(1.2);
        }

        .section-header {
          margin-bottom: var(--spacing-16);
        }

        .glass-section {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-12);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          margin-bottom: var(--spacing-20);
        }

        .glass-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background:
            linear-gradient(
              90deg,
              transparent,
              rgba(255, 255, 255, 0.1),
              transparent
            ),
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              rgba(22, 163, 74, 0.02) 20px,
              rgba(22, 163, 74, 0.02) 21px
            );
          transition: left 0.8s ease;
        }

        .glass-section::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background:
            radial-gradient(circle at 20% 20%, rgba(22, 163, 74, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(22, 163, 74, 0.03) 0%, transparent 50%);
          pointer-events: none;
          opacity: 0.6;
        }

        .glass-section:hover::before {
          left: 100%;
        }

        .glass-section:hover {
          background: rgba(255, 255, 255, 0.9);
          transform: translateY(-4px);
          box-shadow:
            0 24px 64px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 1);
          border-color: rgba(255, 255, 255, 1);
        }

        .section-header h2 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .section-header p {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          max-width: 600px;
          margin: 0 auto;
        }

        /* License Progression Color Coding */
        .g1-to-g2 {
          color: #eab308;
          font-weight: 700;
        }

        .g2-to-g {
          color: var(--primary-green);
          font-weight: 700;
        }

        .services-grid {
          margin-bottom: var(--spacing-20);
        }


        .service-card {
          position: relative;
          text-align: center;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          flex: 1;
        }

        .service-icon {
          color: var(--primary-green);
          margin-bottom: var(--spacing-4);
          display: flex;
          justify-content: center;
        }

        .service-card h3 {
          margin-bottom: var(--spacing-3);
          color: var(--gray-900);
        }

        .service-card p {
          margin-bottom: var(--spacing-6);
          color: var(--gray-600);
        }

        .service-features {
          list-style: none;
          margin-bottom: var(--spacing-6);
        }

        .service-features li {
          padding: var(--spacing-2) 0;
          color: var(--gray-700);
          position: relative;
          padding-left: var(--spacing-6);
        }

        .service-features li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--primary-green);
          font-weight: bold;
        }

        .service-price {
          margin-bottom: var(--spacing-6);
        }

        .price {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--primary-green);
        }

        .price-unit {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-left: var(--spacing-2);
        }

        /* View Packages Section */
        .view-packages-section {
          text-align: center;
        }

        .packages-preview {
          max-width: 900px;
          margin: 0 auto;
        }

        .package-preview-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-12);
        }

        .package-preview-item {
          background: var(--white);
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
          border: 2px solid var(--gray-100);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .package-preview-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(22, 163, 74, 0.05),
            transparent
          );
          transition: left 0.5s ease;
        }

        .package-preview-item:hover::before {
          left: 100%;
        }

        .package-preview-item:hover {
          border-color: var(--primary-green);
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(22, 163, 74, 0.15);
        }

        .preview-icon {
          background: var(--primary-green);
          color: var(--white);
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--spacing-4);
          transition: all 0.3s ease;
        }

        .package-preview-item:hover .preview-icon {
          transform: scale(1.1);
          box-shadow: 0 8px 24px rgba(22, 163, 74, 0.3);
        }

        .package-preview-item h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-2);
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .package-preview-item p {
          color: var(--gray-600);
          margin: 0;
          font-size: var(--font-size-base);
        }

        .view-packages-cta {
          margin-top: var(--spacing-8);
        }

        .btn-large {
          padding: var(--spacing-4) var(--spacing-8);
          font-size: var(--font-size-lg);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-2);
          transition: all 0.3s ease;
        }

        .btn-large:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(22, 163, 74, 0.3);
        }

        .btn-large svg {
          transition: transform 0.3s ease;
        }

        .btn-large:hover svg {
          transform: translateX(4px);
        }

        .cta-subtext {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          margin-top: var(--spacing-3);
          margin-bottom: 0;
        }

        /* Discounts Section */
        .discounts-section {
          margin-bottom: var(--spacing-16);
        }

        .discounts-section .section-header {
          margin-bottom: var(--spacing-12);
        }

        .discounts-section .section-header h3,
        .discounts-section .section-header p {
          color: var(--gray-900);
        }

        .discounts-grid {
          gap: var(--spacing-8);
          max-width: 800px;
          margin: 0 auto;
        }

        .discount-card {
          background: var(--white);
          color: var(--gray-900);
          text-align: center;
          position: relative;
          overflow: hidden;
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          transition: transform 0.3s ease;
        }

        .discount-card:hover {
          transform: translateY(-4px);
        }

        .discount-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--primary-green);
        }

        .discount-card h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
          font-size: var(--font-size-xl);
        }

        .discount-card p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-6);
          line-height: 1.6;
        }

        .discount-value {
          background: var(--primary-green);
          color: var(--white);
          padding: var(--spacing-3) var(--spacing-6);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: var(--font-size-lg);
          display: inline-block;
          margin-top: var(--spacing-4);
          box-shadow: var(--shadow-md);
        }

        .packages-section {
          margin-bottom: var(--spacing-20);
        }

        .packages-section .section-header {
          margin-bottom: var(--spacing-12);
        }


        .package-card {
          text-align: center;
          position: relative;
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }


        .package-price {
          margin: var(--spacing-4) 0;
        }

        .package-price .price {
          font-size: var(--font-size-3xl);
          font-weight: 700;
          color: var(--primary-green);
          display: block;
        }

        .price-unit {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-left: var(--spacing-1);
        }

        .package-features {
          list-style: none;
          margin: var(--spacing-6) 0;
          text-align: left;
        }

        .package-features li {
          padding: var(--spacing-2) 0;
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
        }

        .package-features li.included {
          color: var(--gray-700);
        }

        .package-features li.excluded {
          color: var(--gray-400);
          text-decoration: line-through;
        }

        .feature-icon {
          flex-shrink: 0;
        }

        .package-features li.included .feature-icon {
          color: var(--primary-green);
        }

        .package-features li.excluded .feature-icon {
          color: var(--gray-400);
        }

        .package-note {
          text-align: center;
          margin-top: var(--spacing-8);
        }

        .package-note p {
          font-size: var(--font-size-sm);
          color: var(--gray-600);
          font-style: italic;
        }

        /* Individual Packages Styling */
        .individual-packages-section,
        .senior-packages-section {
          margin-bottom: var(--spacing-8);
        }

        .individual-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: var(--spacing-6);
          margin-bottom: var(--spacing-4);
        }

        /* First 3 items take 2 columns each */
        .individual-grid .individual-package-card:nth-child(1),
        .individual-grid .individual-package-card:nth-child(2),
        .individual-grid .individual-package-card:nth-child(3) {
          grid-column: span 2;
        }

        /* Last 2 items take 3 columns each (centered) */
        .individual-grid .individual-package-card:nth-child(4) {
          grid-column: 2 / 4;
        }

        .individual-grid .individual-package-card:nth-child(5) {
          grid-column: 4 / 6;
        }

        .individual-package-card {
          background: var(--white);
          padding: var(--spacing-6);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          text-align: center;
          border: 1px solid var(--gray-200);
          transition: all 0.3s ease;
        }

        .individual-package-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }

        .individual-package-card h5 {
          margin-bottom: var(--spacing-4);
          color: var(--gray-900);
          font-size: var(--font-size-lg);
        }

        .individual-price {
          margin-bottom: var(--spacing-4);
        }

        .individual-price .price {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--primary-green);
        }

        .individual-price .price-unit {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          margin-left: var(--spacing-1);
        }

        .btn-sm {
          padding: var(--spacing-2) var(--spacing-4);
          font-size: var(--font-size-sm);
        }

        /* Discounts Section */
        .discounts-section {
          margin-bottom: var(--spacing-16);
        }

        .discounts-section .section-header {
          margin-bottom: var(--spacing-12);
        }

        .discounts-section .section-header h3,
        .discounts-section .section-header p {
          color: var(--gray-900);
        }

        .discounts-grid {
          gap: var(--spacing-8);
          max-width: 800px;
          margin: 0 auto;
        }

        .discount-card {
          background: var(--white);
          color: var(--gray-900);
          text-align: center;
          position: relative;
          overflow: hidden;
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          transition: transform 0.3s ease;
        }

        .discount-card:hover {
          transform: translateY(-4px);
        }

        .discount-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--primary-green);
        }

        .discount-card h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
          font-size: var(--font-size-xl);
        }

        .discount-card p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-6);
          line-height: 1.6;
        }

        .discount-value {
          background: var(--primary-green);
          color: var(--white);
          padding: var(--spacing-3) var(--spacing-6);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: var(--font-size-lg);
          display: inline-block;
          margin-top: var(--spacing-4);
          box-shadow: var(--shadow-md);
        }

        .why-choose-us h3 {
          margin-bottom: var(--spacing-12);
          color: var(--gray-900);
        }

        .benefits-grid {
          gap: var(--spacing-8);
        }

        .benefit {
          display: flex;
          gap: var(--spacing-4);
          align-items: flex-start;
        }

        .benefit-icon {
          color: var(--primary-green);
          flex-shrink: 0;
          margin-top: var(--spacing-1);
        }

        .benefit h4 {
          margin-bottom: var(--spacing-2);
          color: var(--gray-900);
        }

        .benefit p {
          color: var(--gray-600);
          margin: 0;
        }

        /* Instructors Preview Section */
        .instructors-preview-section {
          text-align: center;
        }

        .instructors-preview-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-12);
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }

        .instructor-preview-card {
          background: var(--white);
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
          border: 2px solid var(--gray-100);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .instructor-preview-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(22, 163, 74, 0.05),
            transparent
          );
          transition: left 0.5s ease;
        }

        .instructor-preview-card:hover::before {
          left: 100%;
        }

        .instructor-preview-card:hover {
          border-color: var(--primary-green);
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(22, 163, 74, 0.15);
        }

        .instructor-preview-avatar {
          margin: 0 auto var(--spacing-4);
        }

        .instructor-preview-avatar .avatar-fallback {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary-green), #059669);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 auto;
          box-shadow: 0 8px 24px rgba(22, 163, 74, 0.2);
        }

        .instructor-preview-info h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-1);
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .instructor-preview-title {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-4);
        }

        .instructor-preview-stats {
          display: flex;
          justify-content: center;
          gap: var(--spacing-2);
          margin-bottom: var(--spacing-4);
        }

        .stat-badge {
          background: rgba(34, 197, 94, 0.1);
          color: #059669;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(34, 197, 94, 0.2);
        }

        .instructor-preview-car {
          display: flex;
          justify-content: center;
        }

        .car-badge {
          background: rgba(59, 130, 246, 0.1);
          color: #2563eb;
          padding: var(--spacing-2) var(--spacing-4);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .instructors-preview-cta {
          margin-top: var(--spacing-8);
        }

        @media (max-width: 768px) {
          .instructors-preview-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .instructor-preview-card {
            padding: var(--spacing-6);
          }
        }

        @media (max-width: 768px) {
          .slideshow-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
            text-align: center;
          }

          .slideshow-text h3 {
            font-size: var(--font-size-xl);
          }

          .slideshow-text p {
            font-size: var(--font-size-base);
          }


          .package-preview-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .discounts-grid {
            grid-template-columns: 1fr;
          }

          .benefit {
            text-align: center;
            flex-direction: column;
            align-items: center;
          }

          .journey-path {
            flex-direction: column;
            align-items: center;
            gap: var(--spacing-6);
          }

          .journey-step {
            text-align: center;
            max-width: 200px;
          }

          .journey-road {
            width: 60px;
            height: 40px;
            transform: rotate(90deg);
          }

          .moving-car {
            animation: journeyCarMobile 4s ease-in-out infinite alternate;
          }

          @keyframes journeyCarMobile {
            0% { transform: translateY(-10px); opacity: 0.7; }
            100% { transform: translateY(10px); opacity: 1; }
          }
        }

        /* License Journey Styling */
        .license-journey-section {
          background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.9) 100%);
        }

        .journey-path {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .journey-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          z-index: 2;
          position: relative;
        }

        .step-icon {
          background: var(--white);
          border: 3px solid var(--primary-green);
          border-radius: 50%;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--spacing-3);
          color: var(--primary-green);
          animation: pulseIcon 3s ease-in-out infinite;
          box-shadow: 0 8px 24px rgba(22, 163, 74, 0.2);
        }

        .step-1 .step-icon {
          animation-delay: 0s;
        }

        .step-2 .step-icon {
          animation-delay: 1s;
        }

        .step-3 .step-icon {
          animation-delay: 2s;
        }

        @keyframes pulseIcon {
          0%, 100% { transform: scale(1); box-shadow: 0 8px 24px rgba(22, 163, 74, 0.2); }
          50% { transform: scale(1.1); box-shadow: 0 12px 32px rgba(22, 163, 74, 0.4); }
        }

        .journey-step h4 {
          margin-bottom: var(--spacing-2);
          color: var(--gray-900);
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .journey-step p {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          margin: 0;
        }

        .journey-road {
          flex: 1;
          position: relative;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-green) 0%, rgba(22, 163, 74, 0.3) 100%);
          margin: 0 var(--spacing-4);
          border-radius: 2px;
          overflow: hidden;
        }

        .road-line {
          position: absolute;
          top: 50%;
          left: 0;
          width: 100%;
          height: 2px;
          background: repeating-linear-gradient(
            90deg,
            var(--white) 0px,
            var(--white) 10px,
            transparent 10px,
            transparent 20px
          );
          transform: translateY(-50%);
          animation: roadMove 2s linear infinite;
        }

        @keyframes roadMove {
          0% { transform: translateY(-50%) translateX(-20px); }
          100% { transform: translateY(-50%) translateX(0px); }
        }

        .moving-car {
          position: absolute;
          top: 50%;
          left: 20%;
          transform: translateY(-50%);
          color: var(--primary-green);
          animation: journeyCar 4s ease-in-out infinite;
        }

        .car-journey-1 {
          animation-delay: 0.5s;
        }

        .car-journey-2 {
          animation-delay: 2.5s;
        }

        @keyframes journeyCar {
          0% { left: 10%; opacity: 0.7; }
          50% { left: 50%; opacity: 1; }
          100% { left: 90%; opacity: 0.7; }
        }

        @media (max-width: 768px) {
        }
      `}</style>
    </section>
  );
};

export default Services;