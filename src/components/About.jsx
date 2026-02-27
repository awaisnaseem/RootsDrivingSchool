import React from 'react';
import { Shield, Heart, Target, Users, BookOpen, Trophy } from 'lucide-react';

const About = () => {
  const serviceAreas = [
    {
      region: "Halton Region",
      areas: ["Milton", "Oakville", "Burlington", "Halton Hills"]
    },
    {
      region: "Kitchener-Waterloo",
      areas: ["Kitchener", "Waterloo", "Cambridge", "Guelph"]
    },
    {
      region: "Greater Toronto Area",
      areas: ["Mississauga", "Brampton", "Orangeville"]
    }
  ];

  const values = [
    {
      icon: <Shield size={40} />,
      title: "MTO Approved",
      description: "Since we are approved by the Ministry of Transportation, we guarantee quality education that meets all standards."
    },
    {
      icon: <Heart size={40} />,
      title: "Professional & Friendly",
      description: "We are known for our professional, friendly and reliable service that makes learning enjoyable."
    },
    {
      icon: <Target size={40} />,
      title: "Personalized Learning",
      description: "We understand every student is different and have structured lesson plans that work with every student till their success."
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-intro">
          <div className="intro-content">
            <h2>About Roots Driving School</h2>
            <p className="intro-text">
              We are a top-rated Ministry of Transportation approved driving school serving Milton and the surrounding areas.
              Known for our professional, friendly and reliable service, we help students build confidence and become safe drivers.
            </p>
            <p>
              We not only help you in getting the license, but also educate you with knowledge, skill and techniques to build confidence and make you a safe driver.
              We work with students at their ease to make their learning experience enjoyable.
            </p>
            <p>
              At Roots Driving School, we understand every student is different and have different capacity of learning.
              Our structured lesson plans work with every student till their success.
            </p>

            <div className="achievement-stats">
              <div className="achievement">
                <BookOpen className="achievement-icon" />
                <div>
                  <div className="achievement-number">2000+</div>
                  <div className="achievement-label">Students Graduated</div>
                </div>
              </div>
              <div className="achievement">
                <Trophy className="achievement-icon" />
                <div>
                  <div className="achievement-number">95%</div>
                  <div className="achievement-label">First-Time Pass Rate</div>
                </div>
              </div>
              <div className="achievement">
                <Users className="achievement-icon" />
                <div>
                  <div className="achievement-number">15+</div>
                  <div className="achievement-label">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>

          <div className="intro-image">
            <div className="image-placeholder">
              <div className="school-illustration">
                <div className="building"></div>
                <div className="sign">Roots Driving School</div>
                <div className="cars">
                  <div className="car car1"></div>
                  <div className="car car2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="values-section glass-section">
          <h3 className="text-center">Our Core Values</h3>
          <div className="values-grid grid grid-3">
            {values.map((value, index) => (
              <div key={index} className="value-card card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
          <div className="mto-badge">
            <p>
              <strong>"Are you MTO Approved?"</strong> is the most frequently posed query for anyone wishing to complete a course.
              <strong> YES!</strong> Since we are approved by the Ministry of Transportation, we can guarantee that our students
              will leave happy and prepared to reduce their insurance costs.
            </p>
          </div>
        </div>

        <div className="service-areas-section glass-section">
          <h3 className="text-center">Areas We Cover</h3>
          <p className="text-center areas-description">
            We offer driving lessons across Halton region and its adjacent areas.
          </p>
          <div className="areas-grid grid grid-3">
            {serviceAreas.map((area, index) => (
              <div key={index} className="area-card card">
                <h4>{area.region}</h4>
                <ul className="area-list">
                  {area.areas.map((city, idx) => (
                    <li key={idx}>{city}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .about {
          background: var(--gray-50);
        }

        .about-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-16);
          align-items: center;
          margin-bottom: var(--spacing-20);
        }

        .intro-content h2 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-6);
        }

        .intro-text {
          font-size: var(--font-size-lg);
          color: var(--gray-700);
          margin-bottom: var(--spacing-4);
        }

        .intro-content p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-6);
        }

        .achievement-stats {
          display: flex;
          gap: var(--spacing-8);
          margin-top: var(--spacing-8);
        }

        .achievement {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
        }

        .achievement-icon {
          color: var(--primary-green);
          flex-shrink: 0;
        }

        .achievement-number {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--gray-900);
          line-height: 1;
        }

        .achievement-label {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
        }

        .intro-image {
          display: flex;
          justify-content: center;
        }

        .image-placeholder {
          width: 350px;
          height: 250px;
          background: linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-dark) 100%);
          border-radius: var(--radius-2xl);
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .school-illustration {
          position: relative;
          width: 200px;
          height: 150px;
        }

        .building {
          width: 150px;
          height: 100px;
          background: var(--white);
          border-radius: var(--radius-lg);
          position: absolute;
          bottom: 30px;
          left: 25px;
        }

        .sign {
          position: absolute;
          top: 20px;
          left: 50px;
          background: var(--accent-blue);
          color: var(--white);
          padding: var(--spacing-1) var(--spacing-2);
          border-radius: var(--radius-md);
          font-size: var(--font-size-xs);
          font-weight: 500;
        }

        .cars {
          position: absolute;
          bottom: 10px;
        }

        .car {
          width: 40px;
          height: 20px;
          background: var(--accent-orange);
          border-radius: 8px;
          position: absolute;
        }

        .car1 {
          left: 40px;
        }

        .car2 {
          left: 100px;
          background: var(--accent-blue);
        }

        .values-section {
          margin-bottom: var(--spacing-20);
        }

        .values-section h3 {
          margin-bottom: var(--spacing-12);
          color: var(--gray-900);
        }

        .value-card {
          text-align: center;
        }

        .value-icon {
          color: var(--primary-green);
          margin-bottom: var(--spacing-4);
          display: flex;
          justify-content: center;
        }

        .value-card h4 {
          margin-bottom: var(--spacing-3);
          color: var(--gray-900);
        }

        .value-card p {
          color: var(--gray-600);
          margin: 0;
        }

        .service-areas-section {
          margin-bottom: var(--spacing-16);
        }

        .service-areas-section h3 {
          margin-bottom: var(--spacing-4);
          color: var(--gray-900);
        }

        .areas-description {
          font-size: var(--font-size-lg);
          color: var(--gray-600);
          margin-bottom: var(--spacing-12);
        }

        .area-card {
          text-align: center;
        }

        .area-card h4 {
          margin-bottom: var(--spacing-4);
          color: var(--primary-green);
          font-size: var(--font-size-xl);
        }

        .area-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .area-list li {
          padding: var(--spacing-2) 0;
          color: var(--gray-700);
          font-size: var(--font-size-base);
          border-bottom: 1px solid var(--gray-100);
        }

        .area-list li:last-child {
          border-bottom: none;
        }

        .mto-badge {
          margin-top: var(--spacing-12);
          background: linear-gradient(135deg, var(--primary-green) 0%, #15803d 100%);
          color: var(--white);
          padding: var(--spacing-8);
          border-radius: var(--radius-2xl);
          text-align: center;
        }

        .mto-badge p {
          margin: 0;
          font-size: var(--font-size-lg);
          line-height: 1.6;
          color: var(--white);
        }

        .mto-badge strong {
          color: var(--white);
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
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transition: left 0.8s ease;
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

        @media (max-width: 768px) {
          .about-intro {
            grid-template-columns: 1fr;
            gap: var(--spacing-12);
            text-align: center;
          }

          .achievement-stats {
            justify-content: center;
            flex-wrap: wrap;
          }

          .achievement {
            flex-direction: column;
            text-align: center;
            gap: var(--spacing-2);
          }

          .image-placeholder {
            width: 300px;
            height: 200px;
          }
        }

        @media (max-width: 480px) {
          .achievement-stats {
            flex-direction: column;
            gap: var(--spacing-4);
          }
        }
      `}</style>
    </section>
  );
};

export default About;