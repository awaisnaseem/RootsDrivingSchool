import React, { useState, useEffect } from 'react';
import { Check, X, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Packages = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    // Scroll after the filter changes and DOM updates
    const timer = setTimeout(() => {
      let targetId = '';
      switch(selectedFilter) {
        case 'bde':
          targetId = 'bde-section';
          break;
        case 'g1-g2':
          targetId = 'g1-g2-section';
          break;
        case 'g2-g':
          targetId = 'g2-g-section';
          break;
        case 'senior':
          targetId = 'senior-section';
          break;
        case 'all':
        default:
          targetId = 'packages-main';
          break;
      }

      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerHeight = 52;
        const additionalOffset = 20;
        const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerHeight - additionalOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [selectedFilter]);

  const handleFilterClick = (filterType) => {
    setSelectedFilter(filterType);
  };

  const bdePackages = [
    {
      name: "BDE Package 1",
      description: "Complete certification course with insurance discount",
      price: 650,
      features: [
        { name: "10 Hours In-Car Training", included: true },
        { name: "30 Hours Online", included: true },
        { name: "MTO Certification", included: true },
        { name: "Insurance Discount", included: true },
        { name: "Get G2 in 8 months", included: true },
        { name: "Local Road Test", included: false },
        { name: "Out Of City Road Test", included: false }
      ],
      popular: false
    },
    {
      name: "BDE Package 2",
      description: "Includes local road test preparation",
      price: 810,
      features: [
        { name: "10 Hours In-Car Training", included: true },
        { name: "30 Hours Online", included: true },
        { name: "MTO Certification", included: true },
        { name: "Insurance Discount", included: false },
        { name: "Get G2 in 8 months", included: true },
        { name: "Local Road Test*", included: true },
        { name: "Out Of City Road Test", included: false }
      ],
      popular: true
    },
    {
      name: "BDE Package 3",
      description: "Complete package with local & out-of-city road test",
      price: 860,
      features: [
        { name: "10 Hours In-Car Training", included: true },
        { name: "30 Hours Online", included: true },
        { name: "MTO Certification", included: true },
        { name: "Insurance Discount", included: true },
        { name: "Get G2 in 8 months", included: true },
        { name: "Local Road Test*", included: true },
        { name: "Out Of City Road Test*", included: true }
      ],
      popular: false
    }
  ];

  const individualG1toG2 = [
    {
      id: "individual-lesson",
      name: "Individual In-Car Lesson",
      price: 58,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-3hr-kwc",
      name: "3 Hr Training + Road Test (KWC)",
      price: 279,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-3hr-oakville",
      name: "3 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 279,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-2hr-kwc",
      name: "2 Hr Training + Road Test (KWC)",
      price: 249,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-2hr-oakville",
      name: "2 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 249,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-1hr-kwc",
      name: "1 Hr Training + Road Test (KWC)",
      price: 219,
      type: "G1 to G2"
    },
    {
      id: "g1-g2-1hr-oakville",
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 219,
      type: "G1 to G2"
    }
  ];

  const individualG2toG = [
    {
      id: "individual-lesson",
      name: "Individual In-Car Lesson (Senior 65+)",
      price: 58,
      type: "G2 to G"
    },
    {
      id: "g2-g-3hr-kwc",
      name: "3 Hr Training + Road Test (KWC)",
      price: 349,
      type: "G2 to G"
    },
    {
      id: "g2-g-3hr-oakville",
      name: "3 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 349,
      type: "G2 to G"
    },
    {
      id: "g2-g-2hr-kwc",
      name: "2 Hr Training + Road Test (KWC)",
      price: 309,
      type: "G2 to G"
    },
    {
      id: "g2-g-2hr-oakville",
      name: "2 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 309,
      type: "G2 to G"
    },
    {
      id: "g2-g-1hr-kwc",
      name: "1 Hr Training + Road Test (KWC)",
      price: 265,
      type: "G2 to G"
    },
    {
      id: "g2-g-1hr-oakville",
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 279,
      type: "G2 to G"
    }
  ];

  const seniorPackages = [
    {
      id: "senior-refresher",
      name: "Individual Senior Refresher In-Car Lesson",
      price: 58,
      type: "Senior"
    },
    {
      id: "senior-1hr-kwc",
      name: "1 Hr Training + Road Test (KWC)",
      price: 265,
      type: "Senior"
    },
    {
      id: "senior-1hr-oakville",
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      price: 325,
      type: "Senior",
      inclHST: true
    }
  ];

  return (
    <section id="packages" className="packages section">
      <div className="packages-layout">
        {/* Professional Sidebar */}
        <div className="packages-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-header">
              <Filter size={20} />
              <h3>Filter Packages</h3>
            </div>

            <div className="filter-section">
              <h4>Package Type</h4>
              <div className="filter-options">
                <button
                  className={`filter-option ${selectedFilter === 'all' ? 'active' : ''}`}
                  onClick={() => handleFilterClick('all')}
                >
                  All Packages
                </button>
                <button
                  className={`filter-option ${selectedFilter === 'bde' ? 'active' : ''}`}
                  onClick={() => handleFilterClick('bde')}
                >
                  BDE Courses
                </button>
                <button
                  className={`filter-option ${selectedFilter === 'g1-g2' ? 'active' : ''}`}
                  onClick={() => handleFilterClick('g1-g2')}
                >
                  G1 → G2
                </button>
                <button
                  className={`filter-option ${selectedFilter === 'g2-g' ? 'active' : ''}`}
                  onClick={() => handleFilterClick('g2-g')}
                >
                  G2 → G
                </button>
                <button
                  className={`filter-option ${selectedFilter === 'senior' ? 'active' : ''}`}
                  onClick={() => handleFilterClick('senior')}
                >
                  Senior
                </button>
              </div>
            </div>


          </div>
        </div>

        {/* Main Content */}
        <div id="packages-main" className="packages-main">
          <div className="container">
        <div className="section-header text-center">
          <h1>Our Training Packages</h1>
          <p>Choose from our comprehensive range of driving packages designed to meet your specific needs and experience level.</p>
        </div>

        {/* Individual Lessons */}
        <div className="individual-lessons-section">
          <div className="individual-card">
            <div className="individual-header">
              <h2>Individual Lessons</h2>
              <p>Base pricing - $58 + HST per session</p>
            </div>
            <div className="individual-content">
              <div className="license-types">
                <div className="license-type">
                  <span className="category-badge g1-g2">G1 → G2</span>
                  <div className="type-info">
                    <h4>Individual In-Car Lesson</h4>
                    <p>G1 license holders</p>
                    <div className="price-info">
                      <span className="price">$58</span>
                      <span className="price-unit">+ HST</span>
                    </div>
                    <div className="features">
                      <span>45-minute session</span>
                      <span>Flexible scheduling</span>
                    </div>
                  </div>
                </div>

                <div className="license-type">
                  <span className="category-badge g2-g">G2 → G</span>
                  <div className="type-info">
                    <h4>Individual In-Car Lesson</h4>
                    <p>G2 license holders</p>
                    <div className="price-info">
                      <span className="price">$58</span>
                      <span className="price-unit">+ HST</span>
                    </div>
                    <div className="features">
                      <span>45-minute session</span>
                      <span>Highway preparation</span>
                    </div>
                  </div>
                </div>

                <div className="license-type">
                  <span className="category-badge senior">Senior</span>
                  <div className="type-info">
                    <h4>Senior Refresher Lesson</h4>
                    <p>65+ years old</p>
                    <div className="price-info">
                      <span className="price">$58</span>
                      <span className="price-unit">+ HST</span>
                    </div>
                    <div className="features">
                      <span>45-minute session</span>
                      <span>Confidence building</span>
                    </div>
                  </div>
                </div>
              </div>
              <Link to="/book?package=individual-lesson&packageName=Individual%20Lesson&category=Individual" className="individual-book-btn">
                Book Now
              </Link>
            </div>
          </div>
        </div>

        {/* BDE Certificate Courses */}
        <div id="bde-section" className={`packages-section glass-section ${selectedFilter !== 'all' && selectedFilter !== 'bde' ? 'hidden' : ''}`}>
          <div className="section-header text-center">
            <h3><span className="license-progression g1-to-g2">G1 → G2</span> | BDE Certificate Courses</h3>
            <p>MTO approved courses with up to 20% insurance discount</p>
          </div>

          <div className="packages-grid grid grid-3">
            {bdePackages.map((pkg, index) => (
              <div key={index} className="package-wrapper">
                {pkg.popular && <div className="popular-badge-top">Most Popular</div>}
                <div className={`package-card card ${pkg.popular ? 'popular' : ''}`}>
                  <h4>{pkg.name}</h4>
                <div className="package-price">
                  <span className="price">${pkg.price}</span>
                  <span className="price-unit">Incl HST</span>
                </div>
                <p>{pkg.description}</p>
                <div className="package-content">
                  <ul className="package-features">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className={feature.included ? 'included' : 'excluded'}>
                        {feature.included ? (
                          <Check size={16} className="feature-icon" />
                        ) : (
                          <X size={16} className="feature-icon" />
                        )}
                        <span>{feature.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="package-footer">
                  <Link to={`/book?package=${pkg.id || `bde-${index + 1}`}&packageName=${encodeURIComponent(pkg.name)}&category=BDE`} className="btn btn-secondary">
                    Book Now
                  </Link>
                </div>
                </div>
              </div>
            ))}
          </div>
          <div className="package-note">
            <p>*Road test booking fee (G2 $52.50, G $90.75) is not included in BDE courses.</p>
          </div>
        </div>

        {/* Individual Packages G1 to G2 */}
        <div id="g1-g2-section" className={`individual-packages-section glass-section ${selectedFilter !== 'all' && selectedFilter !== 'g1-g2' ? 'hidden' : ''}`}>
          <div className="section-header text-center">
            <h3><span className="license-progression g1-to-g2">G1 → G2</span> | Individual Packages</h3>
            <p>Flexible in-car training options</p>
          </div>

          <div className="individual-grid">
            {individualG1toG2.map((pkg, index) => (
              <div key={index} className="individual-package-card">
                <div className="individual-header">
                  <h5>{pkg.name}</h5>
                </div>
                <div className="individual-content">
                  <div className="individual-price">
                    <span className="price">${pkg.price}</span>
                    <span className="price-unit">+ HST</span>
                  </div>
                </div>
                <div className="individual-footer">
                  <Link to={`/book?package=${pkg.id || `g1-g2-${index}`}&packageName=${encodeURIComponent(pkg.name)}&category=G1-G2`} className="btn btn-primary btn-sm">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Packages G2 to G */}
        <div id="g2-g-section" className={`individual-packages-section glass-section ${selectedFilter !== 'all' && selectedFilter !== 'g2-g' ? 'hidden' : ''}`}>
          <div className="section-header text-center">
            <h3><span className="license-progression g2-to-g">G2 → G</span> | Individual Packages</h3>
            <p>Advanced driving training for full license</p>
          </div>

          <div className="individual-grid">
            {individualG2toG.map((pkg, index) => (
              <div key={index} className="individual-package-card">
                <div className="individual-header">
                  <h5>{pkg.name}</h5>
                </div>
                <div className="individual-content">
                  <div className="individual-price">
                    <span className="price">${pkg.price}</span>
                    <span className="price-unit">+ HST</span>
                  </div>
                </div>
                <div className="individual-footer">
                  <Link to={`/book?package=${pkg.id || `g2-g-${index}`}&packageName=${encodeURIComponent(pkg.name)}&category=G2-G`} className="btn btn-primary btn-sm">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="package-note">
            <p>*Road test booking fee (G2 $53.75, G $91.25) is not included in road test packages.</p>
          </div>
        </div>

        {/* Senior's Package */}
        <div id="senior-section" className={`senior-packages-section glass-section ${selectedFilter !== 'all' && selectedFilter !== 'senior' ? 'hidden' : ''}`}>
          <div className="section-header text-center">
            <h3>Senior Refresher Packages</h3>
            <p>Safe driving packages for our valued senior drivers</p>
          </div>

          <div className="individual-grid">
            {seniorPackages.map((pkg, index) => (
              <div key={index} className="individual-package-card">
                <div className="individual-header">
                  <h5>{pkg.name}</h5>
                </div>
                <div className="individual-content">
                  <div className="individual-price">
                    <span className="price">${pkg.price}</span>
                    <span className="price-unit">{pkg.inclHST ? 'incl HST' : '+ HST'}</span>
                  </div>
                </div>
                <div className="individual-footer">
                  <Link to={`/book?package=${pkg.id || `senior-${index}`}&packageName=${encodeURIComponent(pkg.name)}&category=Senior`} className="btn btn-primary btn-sm">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="package-note">
            <p>*Road test booking fee (G2 $52.50, G $90.75) is not included in road test packages.</p>
            <p>24 hours notice is required for rescheduling or cancellation.</p>
          </div>
        </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .packages-layout {
          display: flex;
          max-width: 1400px;
          margin: 0 auto;
          gap: var(--spacing-6);
          padding: 0 var(--spacing-4);
        }

        .packages-sidebar {
          flex: 0 0 240px;
          position: sticky;
          top: calc(52px + var(--spacing-6));
          height: fit-content;
          order: 1;
          margin-top: calc(var(--spacing-16) + var(--spacing-12));
        }

        .sidebar-content {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.95) 100%);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          box-shadow:
            0 12px 40px rgba(0, 0, 0, 0.12),
            0 4px 16px rgba(0, 0, 0, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
          position: relative;
          overflow: hidden;
        }

        .sidebar-content::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(22, 163, 74, 0.3), transparent);
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          margin-bottom: var(--spacing-6);
          padding-bottom: var(--spacing-4);
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          position: relative;
        }

        .sidebar-header svg {
          color: var(--primary-green);
          background: rgba(22, 163, 74, 0.1);
          padding: var(--spacing-2);
          border-radius: var(--radius-md);
          width: 32px;
          height: 32px;
        }

        .sidebar-header h3 {
          color: var(--gray-900);
          margin: 0;
          font-size: var(--font-size-lg);
          font-weight: 700;
          letter-spacing: -0.025em;
        }

        .filter-section {
          margin-bottom: var(--spacing-6);
        }

        .filter-section h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .filter-options {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-2);
        }

        .filter-option {
          display: flex;
          align-items: center;
          padding: var(--spacing-3) var(--spacing-4);
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%);
          color: var(--gray-700);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-align: left;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .filter-option::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: transparent;
          transition: all 0.3s ease;
        }

        .filter-option:hover {
          background: linear-gradient(135deg, rgba(22, 163, 74, 0.08) 0%, rgba(22, 163, 74, 0.05) 100%);
          border-color: rgba(22, 163, 74, 0.25);
          color: var(--primary-green);
          transform: translateX(4px);
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.1);
        }

        .filter-option:hover::before {
          background: var(--primary-green);
        }

        .filter-option.active {
          background: linear-gradient(135deg, var(--primary-green) 0%, #059669 100%);
          border-color: var(--primary-green);
          color: white;
          transform: translateX(6px);
          box-shadow:
            0 6px 20px rgba(22, 163, 74, 0.3),
            0 2px 8px rgba(22, 163, 74, 0.2);
        }

        .filter-option.active::before {
          background: rgba(255, 255, 255, 0.3);
        }


        .sidebar-cta {
          display: block;
          width: 100%;
          background: linear-gradient(135deg, var(--primary-green) 0%, #059669 100%);
          color: white;
          padding: var(--spacing-4) var(--spacing-4);
          border-radius: var(--radius-xl);
          text-align: center;
          text-decoration: none;
          font-weight: 600;
          font-size: var(--font-size-sm);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow:
            0 6px 20px rgba(22, 163, 74, 0.25),
            0 2px 8px rgba(22, 163, 74, 0.15);
          position: relative;
          overflow: hidden;
          margin-top: var(--spacing-6);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: var(--spacing-6);
        }

        .sidebar-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.6s ease;
        }

        .sidebar-cta:hover::before {
          left: 100%;
        }

        .sidebar-cta:hover {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          transform: translateY(-3px);
          box-shadow:
            0 12px 32px rgba(22, 163, 74, 0.35),
            0 4px 16px rgba(22, 163, 74, 0.2);
          color: white;
        }

        .packages-main {
          flex: 1;
          order: 2;
        }

        .hidden {
          display: none;
        }

        @media (max-width: 1200px) {
          .packages-layout {
            flex-direction: column;
          }

          .packages-sidebar {
            order: -1;
            position: static;
            flex: none;
          }

          .sidebar-content {
            margin-bottom: var(--spacing-6);
          }

          .filter-options {
            flex-direction: row;
            flex-wrap: wrap;
            gap: var(--spacing-2);
          }

          .filter-option {
            flex: 1;
            min-width: 120px;
          }
        }

        @media (max-width: 768px) {
          .packages-layout {
            padding: 0 var(--spacing-3);
          }

          .sidebar-content {
            padding: var(--spacing-6);
          }

          .filter-option {
            font-size: var(--font-size-xs);
            padding: var(--spacing-2) var(--spacing-3);
          }

        }
        .packages {
          background: var(--gray-50);
          padding: var(--spacing-20) 0;
        }

        .section-header {
          margin-bottom: var(--spacing-16);
        }

        .section-header h1 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .section-header h3 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-3);
          font-size: var(--font-size-2xl);
        }

        .section-header p {
          color: var(--gray-600);
          font-size: var(--font-size-lg);
          max-width: 600px;
          margin: 0 auto;
        }

        .glass-section {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-12);
          margin-bottom: var(--spacing-16);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          position: relative;
          overflow: hidden;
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
          transition: left 0.6s ease;
          pointer-events: none;
        }

        .glass-section:hover::before {
          left: 100%;
        }

        .glass-section:hover {
          transform: translateY(-4px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(255, 255, 255, 0.5);
        }

        /* Individual Package Grid */
        .individual-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--spacing-6);
          align-items: stretch;
        }

        .individual-package-card {
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: var(--radius-xl);
          padding: var(--spacing-6);
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 200px;
        }

        .individual-package-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
          background: rgba(255, 255, 255, 0.95);
          border-color: rgba(22, 163, 74, 0.2);
        }

        .individual-package-card h5 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
          font-size: var(--font-size-lg);
          font-weight: 600;
          line-height: 1.3;
        }

        .individual-price {
          margin-bottom: var(--spacing-6);
        }

        .individual-price .price {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--primary-green);
          display: block;
        }

        .individual-price .price-unit {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .package-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .package-footer {
          margin-top: auto;
          padding-top: var(--spacing-4);
        }

        .individual-header {
          margin-bottom: var(--spacing-4);
        }

        .individual-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .individual-footer {
          margin-top: auto;
          padding-top: var(--spacing-4);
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

        .packages-section {
          margin-bottom: var(--spacing-20);
        }

        .packages-section .section-header {
          margin-bottom: var(--spacing-12);
        }

        .package-card {
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-xl);
          padding: var(--spacing-6);
          text-align: center;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
          display: flex;
          flex-direction: column;
          flex: 1;
          justify-content: space-between;
        }

        .package-card.popular {
          border-color: var(--primary-green);
          box-shadow:
            0 12px 40px rgba(22, 163, 74, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.98);
          border-top-left-radius: 0;
          border-top-right-radius: 0;
        }

        .package-card:hover {
          transform: translateY(-8px);
          box-shadow:
            0 20px 56px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(22, 163, 74, 0.3);
        }


        .packages-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-6);
          align-items: stretch;
        }

        .package-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 520px;
        }

        .popular-badge-top {
          background: linear-gradient(135deg, var(--primary-green) 0%, #059669 100%);
          color: white;
          padding: var(--spacing-2) var(--spacing-4);
          border-radius: var(--radius-xl) var(--radius-xl) 0 0;
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-align: center;
          box-shadow: 0 2px 8px rgba(22, 163, 74, 0.3);
          margin-bottom: 0;
          position: relative;
          z-index: 2;
        }

        .package-card h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-3);
          font-size: var(--font-size-lg);
          font-weight: 700;
        }

        .package-price {
          margin-bottom: var(--spacing-4);
        }

        .package-price .price {
          font-size: var(--font-size-2xl);
          font-weight: 900;
          color: var(--primary-green);
          display: block;
          line-height: 1;
        }

        .package-price .price-unit {
          color: var(--gray-500);
          font-size: var(--font-size-xs);
          font-weight: 500;
          margin-top: var(--spacing-1);
        }

        .package-card p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-4);
          font-size: var(--font-size-sm);
        }

        .package-features {
          list-style: none;
          padding: 0;
          margin: 0 0 var(--spacing-6) 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .package-features li {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          margin-bottom: var(--spacing-2);
          font-size: var(--font-size-xs);
          font-weight: 500;
        }

        .package-features li.included {
          color: var(--gray-700);
        }

        .package-features li.excluded {
          color: var(--gray-400);
        }

        .package-features .feature-icon {
          flex-shrink: 0;
        }

        .package-features li.included .feature-icon {
          color: var(--primary-green);
        }

        .package-features li.excluded .feature-icon {
          color: var(--gray-400);
        }

        .package-note {
          background: rgba(255, 247, 237, 0.9);
          border: 1px solid rgba(251, 191, 36, 0.2);
          border-radius: var(--radius-xl);
          padding: var(--spacing-4);
          margin-top: var(--spacing-8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .package-note p {
          color: var(--gray-700);
          font-size: var(--font-size-sm);
          margin: 0;
          line-height: 1.5;
        }

        .package-note p + p {
          margin-top: var(--spacing-2);
        }

        @media (max-width: 768px) {
          .packages-section {
            margin: var(--spacing-16) -var(--spacing-4);
            padding: var(--spacing-12) var(--spacing-4);
            border-radius: 0;
          }

          .individual-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-4);
          }

          .packages-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .package-card {
            padding: var(--spacing-6);
          }

          .individual-package-card {
            padding: var(--spacing-5);
          }

          .package-card h4 {
            font-size: var(--font-size-xl);
          }

          .individual-package-card h5 {
            font-size: var(--font-size-base);
          }

          .package-price .price {
            font-size: var(--font-size-3xl);
          }

          .individual-price .price {
            font-size: var(--font-size-2xl);
          }
        }

        @media (max-width: 480px) {
          .package-card {
            margin: 0 -var(--spacing-2);
          }

          .packages-grid {
            gap: var(--spacing-4);
          }

          .section-header h3 {
            font-size: var(--font-size-xl);
          }

          .section-header p {
            font-size: var(--font-size-base);
          }
        }

        /* Individual Lessons Section */
        .individual-lessons-section {
          margin: var(--spacing-16) 0;
        }

        .individual-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-12);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .individual-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
        }

        .individual-header {
          text-align: center;
          margin-bottom: var(--spacing-10);
        }

        .individual-header h2 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-3xl);
          font-weight: 700;
        }

        .individual-header p {
          color: var(--gray-600);
          font-size: var(--font-size-lg);
          margin: 0;
        }

        .license-types {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-8);
          margin-bottom: var(--spacing-10);
        }

        .license-type {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-4);
          padding: var(--spacing-6);
          background: rgba(248, 250, 252, 0.5);
          border: 1px solid rgba(226, 232, 240, 0.5);
          border-radius: var(--radius-xl);
          transition: all 0.2s ease;
        }

        .license-type:hover {
          background: rgba(248, 250, 252, 0.8);
          border-color: rgba(22, 163, 74, 0.2);
          transform: translateY(-2px);
        }

        .type-info h4 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-2) 0;
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .type-info p {
          color: var(--gray-600);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-base);
        }

        .price-info {
          display: flex;
          align-items: baseline;
          gap: var(--spacing-2);
          margin-bottom: var(--spacing-4);
        }

        .price-info .price {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: var(--primary-green);
          line-height: 1;
        }

        .price-info .price-unit {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          font-weight: 500;
        }

        .features {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-1);
        }

        .features span {
          font-size: var(--font-size-sm);
          color: var(--gray-700);
          font-weight: 500;
        }

        .individual-book-btn {
          width: 100%;
          background: linear-gradient(135deg, var(--primary-green), #059669);
          color: white;
          border: none;
          border-radius: var(--radius-xl);
          padding: var(--spacing-4);
          font-size: var(--font-size-lg);
          font-weight: 600;
          text-decoration: none;
          text-align: center;
          transition: all 0.2s ease;
          display: block;
        }

        .individual-book-btn:hover {
          background: linear-gradient(135deg, #059669, #047857);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(22, 163, 74, 0.3);
        }

        /* Category Badge Styling */
        .category-badge {
          display: inline-block;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          align-self: flex-start;
        }

        .category-badge.g1-g2 {
          background: rgba(234, 179, 8, 0.1);
          color: #eab308;
          border: 1px solid rgba(234, 179, 8, 0.2);
        }

        .category-badge.g2-g {
          background: rgba(59, 130, 246, 0.1);
          color: #3b82f6;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .category-badge.senior {
          background: rgba(147, 51, 234, 0.1);
          color: #9333ea;
          border: 1px solid rgba(147, 51, 234, 0.2);
        }

        @media (max-width: 768px) {
          .individual-lessons-section {
            margin: var(--spacing-12) 0;
          }

          .individual-card {
            padding: var(--spacing-8);
          }

          .individual-header h2 {
            font-size: var(--font-size-2xl);
          }

          .license-types {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .license-type {
            padding: var(--spacing-4);
          }

          .price-info .price {
            font-size: var(--font-size-xl);
          }
        }
      `}</style>
    </section>
  );
};

export default Packages;
