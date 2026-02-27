import React from 'react';
import { Award, Clock, Users, MapPin, Car, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Instructors = () => {

  const instructors = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Driving Instructor",
      experience: "8 years",
      totalStudents: "400+",
      car: "Honda Civic 2023",
      languages: ["English"],
      bio: "Passionate about helping new drivers build confidence with a patient teaching style.",
      avatar: "/images/instructors/instructor-1.jpg",
      certifications: ["MTO Certified", "BDE Certified", "Defensive Driving Specialist"],
      successRate: "95%",
      regions: ['halton', 'gta']
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Driving Instructor",
      experience: "5 years",
      totalStudents: "250+",
      car: "Toyota Corolla 2022",
      languages: ["English"],
      bio: "Calm and methodical approach with expertise in highway driving and advanced techniques.",
      avatar: "/images/instructors/instructor-2.jpg",
      certifications: ["MTO Certified", "Advanced Skills Training"],
      successRate: "92%",
      regions: ['kw', 'gta']
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      title: "Driving Instructor",
      experience: "6 years",
      totalStudents: "320+",
      car: "Nissan Sentra 2023",
      languages: ["English"],
      bio: "Friendly and encouraging instructor who makes complex maneuvers easy to understand.",
      avatar: "/images/instructors/instructor-3.jpg",
      certifications: ["MTO Certified", "BDE Certified"],
      successRate: "94%",
      regions: ['halton', 'kw']
    }
  ];

  // Map region IDs to location names
  const getLocationName = (regionId) => {
    const locationMap = {
      'halton': 'Halton Region',
      'kw': 'Kitchener-Waterloo',
      'gta': 'Greater Toronto Area'
    };
    return locationMap[regionId] || regionId;
  };

  return (
    <section id="instructors" className="instructors section">
      <div className="container">
        <div className="section-header text-center">
          <h1>Meet Our Instructors</h1>
          <p>Get to know our team of certified, experienced driving instructors. Each instructor brings their own expertise and teaching style to help you succeed.</p>
        </div>

        <div className="instructors-grid">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="instructor-card">
              <div className="instructor-header">
                <div className="instructor-avatar">
                  <img
                    src={instructor.avatar}
                    alt={`${instructor.name} - Driving Instructor`}
                    className="avatar-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="avatar-fallback">
                    {instructor.name.charAt(0)}
                  </div>
                </div>
                <div className="instructor-info">
                  <h3>{instructor.name}</h3>
                  <p className="instructor-title">{instructor.title}</p>
                  <div className="instructor-students">
                    <span className="students-text">{instructor.totalStudents}+ students trained</span>
                  </div>
                </div>
              </div>

              <div className="instructor-stats">
                <div className="stat">
                  <Clock size={16} />
                  <span>{instructor.experience} experience</span>
                </div>
                <div className="stat">
                  <Award size={16} />
                  <span>{instructor.successRate} success rate</span>
                </div>
                <div className="stat">
                  <Users size={16} />
                  <span>{instructor.totalStudents}+ students</span>
                </div>
              </div>

              <div className="instructor-car">
                <h4><Car size={16} /> Training Vehicle</h4>
                <div className="car-info">
                  <span className="car-tag">
                    {instructor.car}
                  </span>
                </div>
              </div>

              <div className="instructor-languages">
                <h4><Globe size={16} /> Languages</h4>
                <div className="language-tags">
                  {instructor.languages.map((language, index) => (
                    <span key={index} className="language-tag">
                      {language}
                    </span>
                  ))}
                </div>
              </div>

              <div className="instructor-locations">
                <h4>Available Locations</h4>
                <div className="location-tags">
                  {instructor.regions.map((regionId, index) => (
                    <span key={index} className="location-tag">
                      <MapPin size={12} />
                      {getLocationName(regionId)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="instructor-certifications">
                <h4>Certifications</h4>
                <div className="certification-list">
                  {instructor.certifications.map((cert, index) => (
                    <span key={index} className="certification-badge">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/book"
                className="btn btn-primary book-instructor-btn"
              >
                Book Now
              </Link>
            </div>
              ))}
            </div>

            <div className="booking-info">
          <div className="info-card">
            <h3>How It Works</h3>
            <div className="steps">
              <div className="step">
                <span className="step-number">1</span>
                <div className="step-content">
                  <h4>Select Your Location</h4>
                  <p>Choose your region to see local instructors</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <div className="step-content">
                  <h4>Choose Your Instructor</h4>
                  <p>Browse instructors available in your area</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <div className="step-content">
                  <h4>Book Your Lesson</h4>
                  <p>Click "Book with Instructor" to start learning</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-info">
          <div className="info-card">
            <h3>Ready to Book?</h3>
            <div className="booking-cta">
              <p>Choose your location and instructor to get started with your driving lessons today.</p>
              <Link to="/book" className="btn btn-primary btn-large">
                Start Booking Process
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .instructors {
          background: var(--gray-50);
          padding: var(--spacing-20) 0;
        }

        /* Booking CTA Styles */
        .booking-cta {
          text-align: center;
        }

        .booking-cta p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-6);
          font-size: var(--font-size-lg);
        }

        .btn-large {
          padding: var(--spacing-4) var(--spacing-8);
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .section-header {
          margin-bottom: var(--spacing-16);
        }

        .section-header h1 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .section-header p {
          color: var(--gray-600);
          font-size: var(--font-size-lg);
          max-width: 700px;
          margin: 0 auto;
        }

        .instructors-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-6);
          margin-bottom: var(--spacing-16);
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .instructor-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          position: relative;
        }

        .instructor-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(22, 163, 74, 0.2);
        }

        .instructor-header {
          display: flex;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-6);
          align-items: center;
        }

        .instructor-avatar {
          flex-shrink: 0;
        }

        .avatar-image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center;
          border: 4px solid rgba(22, 163, 74, 0.2);
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
          background: var(--gray-100);
        }

        .avatar-image:hover {
          border-color: var(--primary-green);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          transform: scale(1.05);
        }

        .avatar-fallback {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary-green);
          background: linear-gradient(135deg, rgba(22, 163, 74, 0.1), rgba(22, 163, 74, 0.05));
          border-radius: 50%;
          width: 100px;
          height: 100px;
          display: none;
          align-items: center;
          justify-content: center;
          border: 4px solid rgba(22, 163, 74, 0.2);
          text-transform: uppercase;
        }

        .instructor-info {
          flex: 1;
        }

        .instructor-info h3 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-1) 0;
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .instructor-title {
          color: var(--primary-green);
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin: 0 0 var(--spacing-2) 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .instructor-students {
          display: flex;
          align-items: center;
        }

        .students-text {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .instructor-stats {
          display: flex;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-6);
          flex-wrap: wrap;
        }

        .stat {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .stat svg {
          color: var(--primary-green);
        }

        .instructor-specialties {
          margin-bottom: var(--spacing-6);
        }

        .instructor-specialties h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-3) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .instructor-car,
        .instructor-languages {
          margin-bottom: var(--spacing-6);
        }

        .instructor-car h4,
        .instructor-languages h4 {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--gray-800);
          margin-bottom: var(--spacing-3);
        }

        .car-info {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
        }

        .language-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
        }

        .car-tag {
          background: rgba(59, 130, 246, 0.1);
          color: #2563eb;
          padding: var(--spacing-2) var(--spacing-4);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-sm);
          font-weight: 600;
          border: 1px solid rgba(59, 130, 246, 0.2);
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
        }

        .language-tag {
          background: rgba(168, 85, 247, 0.1);
          color: #7c3aed;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(168, 85, 247, 0.2);
        }

        .instructor-locations {
          margin-bottom: var(--spacing-6);
        }

        .instructor-locations h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-3) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .location-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
        }

        .location-tag {
          background: rgba(59, 130, 246, 0.1);
          color: #2563eb;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(59, 130, 246, 0.2);
          display: flex;
          align-items: center;
          gap: 4px;
          transition: all 0.2s ease;
        }

        .location-tag:hover {
          background: rgba(59, 130, 246, 0.15);
          border-color: rgba(59, 130, 246, 0.3);
          transform: translateY(-1px);
        }

        .location-tag svg {
          flex-shrink: 0;
        }


        .instructor-certifications {
          margin-bottom: var(--spacing-8);
        }

        .instructor-certifications h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-3) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .certification-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
        }

        .certification-badge {
          background: rgba(59, 130, 246, 0.1);
          color: #2563eb;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-md);
          font-size: var(--font-size-xs);
          font-weight: 600;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .book-instructor-btn {
          width: 100%;
          font-size: var(--font-size-base);
          font-weight: 600;
          padding: var(--spacing-4) var(--spacing-6);
          border-radius: var(--radius-xl);
          transition: all 0.2s ease;
        }

        .book-instructor-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 25px rgba(22, 163, 74, 0.3);
        }

        .booking-info {
          margin-top: var(--spacing-16);
        }

        .info-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .info-card h3 {
          color: var(--gray-900);
          text-align: center;
          margin: 0 0 var(--spacing-8) 0;
          font-size: var(--font-size-2xl);
          font-weight: 700;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-6);
        }

        .step {
          display: flex;
          gap: var(--spacing-4);
          align-items: flex-start;
        }

        .step-number {
          background: var(--primary-green);
          color: white;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          flex-shrink: 0;
        }

        .step-content h4 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-2) 0;
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .step-content p {
          color: var(--gray-600);
          margin: 0;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .instructors-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }
        }

        @media (max-width: 768px) {
          .instructors-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .instructor-card {
            padding: var(--spacing-6);
          }

          .instructor-header {
            flex-direction: column;
            text-align: center;
          }

          .instructor-stats {
            justify-content: center;
          }

          .steps {
            grid-template-columns: 1fr;
          }

          .step {
            flex-direction: column;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .instructor-stats {
            flex-direction: column;
            align-items: center;
          }

          .specialty-tags,
          .certification-list,
          .location-tags {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Instructors;