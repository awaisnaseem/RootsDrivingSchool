import React, { useState, useEffect } from 'react';
import { MapPin, Users, ArrowLeft, ChevronRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const Book = () => {
  const [searchParams] = useSearchParams();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const locations = [
    {
      id: 'halton',
      name: 'Halton Region',
      areas: ['Milton', 'Oakville', 'Burlington', 'Halton Hills'],
      description: 'Serving the Halton region with experienced local instructors',
      phone: '(647) 887-2723',
      instructorCount: 2,
      instructorAvatars: ['👩‍🏫', '👩‍💼']
    },
    {
      id: 'kw',
      name: 'Kitchener-Waterloo',
      areas: ['Kitchener', 'Waterloo', 'Cambridge', 'Guelph'],
      description: 'Professional driving instruction in KW and surrounding areas',
      phone: '(905) 462-6418',
      instructorCount: 2,
      instructorAvatars: ['👨‍🏫', '👩‍💼']
    },
    {
      id: 'gta',
      name: 'Greater Toronto Area',
      areas: ['Mississauga', 'Brampton', 'Orangeville'],
      description: 'Expert instructors for GTA locations',
      phone: '(647) 887-2723',
      instructorCount: 2,
      instructorAvatars: ['👩‍🏫', '👨‍🏫']
    }
  ];

  const instructors = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Driving Instructor",
      experience: "8 years",
      totalStudents: "400+",
      car: "Honda Civic 2023",
      languages: ["English"],
      bio: "Sarah is passionate about helping new drivers build confidence on the road. With 8 years of experience and a patient teaching style, she's helped hundreds of students pass their road tests on the first try.",
      avatar: "/images/instructors/instructor-1.jpg",
      certifications: ["MTO Certified", "BDE Certified", "Defensive Driving Specialist"],
      successRate: "95%",
      regions: ['halton', 'gta'],
      availablePackages: ['bde-1', 'bde-2', 'bde-3', 'individual-lesson', 'g1-g2-3hr-kwc', 'g1-g2-3hr-oakville', 'g1-g2-2hr-kwc', 'g1-g2-2hr-oakville', 'g1-g2-1hr-kwc', 'g1-g2-1hr-oakville', 'g2-g-3hr-kwc', 'g2-g-3hr-oakville', 'g2-g-2hr-kwc', 'g2-g-2hr-oakville', 'g2-g-1hr-kwc', 'g2-g-1hr-oakville', 'senior-refresher', 'senior-1hr-kwc', 'senior-1hr-oakville']
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Driving Instructor",
      experience: "5 years",
      totalStudents: "250+",
      car: "Toyota Corolla 2022",
      languages: ["English"],
      bio: "Michael brings a calm and methodical approach to driving instruction. He excels at teaching highway driving techniques and has extensive experience with various driving scenarios.",
      avatar: "/images/instructors/instructor-2.jpg",
      certifications: ["MTO Certified", "Advanced Skills Training"],
      successRate: "92%",
      regions: ['kw', 'gta'],
      availablePackages: ['individual-lesson', 'g1-g2-1hr-kwc', 'g1-g2-2hr-kwc', 'g1-g2-3hr-kwc', 'g1-g2-1hr-oakville', 'g1-g2-2hr-oakville', 'g1-g2-3hr-oakville', 'g2-g-1hr-kwc', 'g2-g-2hr-kwc', 'g2-g-3hr-kwc', 'g2-g-1hr-oakville', 'g2-g-2hr-oakville', 'g2-g-3hr-oakville', 'senior-1hr-kwc', 'senior-1hr-oakville', 'senior-refresher']
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      title: "Driving Instructor",
      experience: "6 years",
      totalStudents: "320+",
      car: "Nissan Sentra 2023",
      languages: ["English"],
      bio: "Emma is known for her friendly and encouraging teaching style. She has a special talent for making complex maneuvers easy to understand and master.",
      avatar: "/images/instructors/instructor-3.jpg",
      certifications: ["MTO Certified", "BDE Certified"],
      successRate: "94%",
      regions: ['halton', 'kw'],
      availablePackages: ['bde-1', 'bde-2', 'bde-3', 'individual-lesson', 'g1-g2-1hr-kwc', 'g1-g2-2hr-kwc', 'g1-g2-3hr-kwc', 'g1-g2-1hr-oakville', 'g1-g2-2hr-oakville', 'g1-g2-3hr-oakville', 'g2-g-1hr-kwc', 'g2-g-2hr-kwc', 'g2-g-3hr-kwc', 'g2-g-1hr-oakville', 'g2-g-2hr-oakville', 'g2-g-3hr-oakville', 'senior-1hr-oakville', 'senior-1hr-kwc', 'senior-refresher']
    }
  ];

  // Filter instructors based on selected location
  const getInstructorsForLocation = (locationId) => {
    return instructors.filter(instructor => instructor.regions.includes(locationId));
  };

  const allPackages = [
    // BDE Certificate Courses
    {
      id: 'bde-1',
      name: "BDE Package 1",
      description: "Complete certification course with insurance discount",
      price: '$650',
      priceNote: 'Incl HST',
      category: 'BDE',
      features: [
        "10 Hours In-Car Training",
        "30 Hours Online",
        "MTO Certification",
        "Insurance Discount",
        "Get G2 in 8 months"
      ],
      excludedFeatures: [
        "Local Road Test",
        "Out Of City Road Test"
      ],
      popular: false
    },
    {
      id: 'bde-2',
      name: "BDE Package 2",
      description: "Includes local road test preparation",
      price: '$810',
      priceNote: 'Incl HST',
      category: 'BDE',
      features: [
        "10 Hours In-Car Training",
        "30 Hours Online",
        "MTO Certification",
        "Get G2 in 8 months",
        "Local Road Test*"
      ],
      excludedFeatures: [
        "Insurance Discount",
        "Out Of City Road Test"
      ],
      popular: true
    },
    {
      id: 'bde-3',
      name: "BDE Package 3",
      description: "Complete package with local & out-of-city road test",
      price: '$860',
      priceNote: 'Incl HST',
      category: 'BDE',
      features: [
        "10 Hours In-Car Training",
        "30 Hours Online",
        "MTO Certification",
        "Insurance Discount",
        "Get G2 in 8 months",
        "Local Road Test*",
        "Out Of City Road Test*"
      ],
      excludedFeatures: [],
      popular: false
    },
    // Individual G1 to G2 Packages
    {
      id: 'individual-lesson',
      name: "Individual In-Car Lesson",
      description: "Single lesson for skill development",
      price: '$58',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["45-minute individual lesson", "Flexible scheduling"],
      popular: false
    },
    {
      id: 'g1-g2-3hr-kwc',
      name: "3 Hr Training + Road Test (KWC)",
      description: "Training and road test in Kitchener-Waterloo-Cambridge",
      price: '$279',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["3 hours training", "Road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g1-g2-3hr-oakville',
      name: "3 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Training and road test in Oakville area",
      price: '$279',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["3 hours training", "Road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    {
      id: 'g1-g2-2hr-kwc',
      name: "2 Hr Training + Road Test (KWC)",
      description: "Training and road test in Kitchener-Waterloo-Cambridge",
      price: '$249',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["2 hours training", "Road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g1-g2-2hr-oakville',
      name: "2 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Training and road test in Oakville area",
      price: '$249',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["2 hours training", "Road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    {
      id: 'g1-g2-1hr-kwc',
      name: "1 Hr Training + Road Test (KWC)",
      description: "Training and road test in Kitchener-Waterloo-Cambridge",
      price: '$219',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["1 hour training", "Road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g1-g2-1hr-oakville',
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Training and road test in Oakville area",
      price: '$219',
      priceNote: '+ HST',
      category: 'G1-G2',
      features: ["1 hour training", "Road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    // Individual G2 to G Packages
    {
      id: 'g2-g-3hr-kwc',
      name: "3 Hr Training + Road Test (KWC)",
      description: "Advanced training and road test in Kitchener-Waterloo-Cambridge",
      price: '$349',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["3 hours training", "G road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g2-g-3hr-oakville',
      name: "3 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Advanced training and road test in Oakville area",
      price: '$349',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["3 hours training", "G road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    {
      id: 'g2-g-2hr-kwc',
      name: "2 Hr Training + Road Test (KWC)",
      description: "Advanced training and road test in Kitchener-Waterloo-Cambridge",
      price: '$309',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["2 hours training", "G road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g2-g-2hr-oakville',
      name: "2 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Advanced training and road test in Oakville area",
      price: '$309',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["2 hours training", "G road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    {
      id: 'g2-g-1hr-kwc',
      name: "1 Hr Training + Road Test (KWC)",
      description: "Advanced training and road test in Kitchener-Waterloo-Cambridge",
      price: '$265',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["1 hour training", "G road test included", "KWC area"],
      popular: false
    },
    {
      id: 'g2-g-1hr-oakville',
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Advanced training and road test in Oakville area",
      price: '$279',
      priceNote: '+ HST',
      category: 'G2-G',
      features: ["1 hour training", "G road test included", "Oakville/Burlington/Mississauga area"],
      popular: false
    },
    // Senior Packages
    {
      id: 'senior-refresher',
      name: "Individual Senior Refresher In-Car Lesson",
      description: "Refresher lesson for senior drivers",
      price: '$58',
      priceNote: '+ HST',
      category: 'Senior',
      features: ["45-minute refresher lesson", "Senior-focused instruction"],
      popular: false
    },
    {
      id: 'senior-1hr-kwc',
      name: "1 Hr Training + Road Test (KWC)",
      description: "Senior driving test preparation in Kitchener-Waterloo-Cambridge",
      price: '$265',
      priceNote: '+ HST',
      category: 'Senior',
      features: ["1 hour training", "Road test included", "KWC area", "Senior-focused"],
      popular: false
    },
    {
      id: 'senior-1hr-oakville',
      name: "1 Hr Training + Road Test (Oakville/Burlington/Mississauga)",
      description: "Senior driving test preparation in Oakville area",
      price: '$325',
      priceNote: 'incl HST',
      category: 'Senior',
      features: ["1 hour training", "Road test included", "Oakville/Burlington/Mississauga area", "Senior-focused"],
      popular: false
    }
  ];

  // Handle package pre-selection from URL parameters
  useEffect(() => {
    const packageId = searchParams.get('package');
    const packageName = searchParams.get('packageName');
    const packageCategory = searchParams.get('category');

    if (packageId) {
      // Find the package in allPackages
      const preSelectedPackage = allPackages.find(pkg => pkg.id === packageId);
      if (preSelectedPackage) {
        setSelectedPackage(preSelectedPackage);
      } else if (packageName) {
        // If package not found by ID but we have name, create a basic package object
        const fallbackPackage = {
          id: packageId,
          name: packageName,
          category: packageCategory || 'Individual',
          price: '$58',
          priceNote: '+ HST',
          description: 'Individual lesson',
          features: []
        };
        setSelectedPackage(fallbackPackage);
      }
    }
  }, [searchParams]);

  // Filter packages based on selected instructor and category
  const getPackagesForInstructor = (instructor) => {
    if (!instructor || !instructor.availablePackages) {
      return allPackages;
    }

    let filteredPackages = allPackages.filter(pkg => instructor.availablePackages.includes(pkg.id));

    // Apply category filter
    if (selectedCategory !== 'all') {
      const categoryMap = {
        'bde': 'BDE',
        'g1-g2': 'G1-G2',
        'g2-g': 'G2-G',
        'senior': 'Senior'
      };
      filteredPackages = filteredPackages.filter(pkg => pkg.category === categoryMap[selectedCategory]);
    }

    return filteredPackages;
  };

  // Get count of packages by category for a specific instructor
  const getPackageCountByCategory = (instructor, category) => {
    if (!instructor || !instructor.availablePackages) {
      return 0;
    }

    return allPackages.filter(pkg =>
      pkg.category === category &&
      instructor.availablePackages.includes(pkg.id)
    ).length;
  };

  // Group packages by category for better organization
  const getPackagesByCategory = (packages) => {
    const categories = {
      'BDE': [],
      'G1-G2': [],
      'G2-G': [],
      'Senior': []
    };

    packages.forEach(pkg => {
      if (categories[pkg.category]) {
        categories[pkg.category].push(pkg);
      }
    });

    return categories;
  };

  return (
    <section id="book" className="book section">
      <div className="container">
        <div className="section-header text-center">
          <div className="progress-container">
            <div className="booking-progress">
            <button
              className={`progress-step ${!selectedLocation ? 'active' : 'completed'} clickable`}
              onClick={() => {
                setSelectedLocation(null);
                setSelectedInstructor(null);
                setSelectedPackage(null);
              }}
            >
              <div className="step-circle">1</div>
              <span>Location</span>
            </button>
            <div className="progress-line"></div>
            <button
              className={`progress-step ${!selectedLocation ? '' : !selectedInstructor ? 'active' : 'completed'} ${selectedLocation ? 'clickable' : 'disabled'}`}
              onClick={() => {
                if (selectedLocation) {
                  setSelectedInstructor(null);
                  setSelectedPackage(null);
                }
              }}
              disabled={!selectedLocation}
            >
              <div className="step-circle">2</div>
              <span>Instructor</span>
            </button>
            <div className="progress-line"></div>
            <button
              className={`progress-step ${!selectedInstructor ? '' : !selectedPackage ? 'active' : 'completed'} ${selectedInstructor ? 'clickable' : 'disabled'}`}
              onClick={() => {
                if (selectedInstructor) {
                  setSelectedPackage(null);
                }
              }}
              disabled={!selectedInstructor}
            >
              <div className="step-circle">3</div>
              <span>Package</span>
            </button>
            <div className="progress-line"></div>
            <button
              className={`progress-step ${!selectedPackage ? 'disabled' : 'active'} ${selectedPackage ? 'clickable' : 'disabled'}`}
              onClick={() => {}}
              disabled={!selectedPackage}
            >
              <div className="step-circle">4</div>
              <span>Schedule</span>
            </button>
            </div>
          </div>

          <div className="title-row">
            <div className="back-button-container">
              {!selectedLocation ? (
                <Link to="/instructors" className="back-button">
                  <ArrowLeft size={18} />
                  <span>Instructors</span>
                </Link>
              ) : !selectedInstructor ? (
                <button
                  className="back-button"
                  onClick={() => {
                    setSelectedLocation(null);
                    setSelectedInstructor(null);
                    setSelectedPackage(null);
                  }}
                >
                  <ArrowLeft size={18} />
                  <span>Locations</span>
                </button>
              ) : !selectedPackage ? (
                <button
                  className="back-button"
                  onClick={() => {
                    setSelectedInstructor(null);
                    setSelectedPackage(null);
                  }}
                >
                  <ArrowLeft size={18} />
                  <span>Instructors</span>
                </button>
              ) : (
                <button
                  className="back-button"
                  onClick={() => {
                    setSelectedPackage(null);
                    window.scrollTo(0, 0);
                  }}
                >
                  <ArrowLeft size={18} />
                  <span>Packages</span>
                </button>
              )}
            </div>
            <h1>
            {!selectedLocation ? 'Select Your Location' :
             !selectedInstructor ? `Instructors in ${selectedLocation.name}` :
             !selectedPackage ? 'Choose Your Package' :
             'Schedule Your Lesson'}
          </h1>
            <div className="title-spacer"></div>
          </div>
          <p>
            {!selectedLocation ? 'Which area would you like to take driving lessons in? Choose your location to see available instructors.' :
             !selectedInstructor ? 'Choose your preferred instructor to book your driving lesson' :
             !selectedPackage ? 'Select the driving package that best fits your needs and experience level' :
             'Pick your preferred dates and times for your driving lessons'}
          </p>
        </div>

{!selectedLocation ? (
          <div className="locations-grid">
            {locations.map((location) => (
              <div
                key={location.id}
                className="location-card"
                onClick={() => {
                  setSelectedLocation(location);
                  window.scrollTo(0, 0);
                }}
              >
                <div className="location-header">
                  <MapPin className="location-icon" size={32} />
                  <h3>{location.name}</h3>
                </div>

                <p className="location-description">{location.description}</p>

                <div className="location-areas">
                  <span className="areas-label">Areas covered:</span>
                  <div className="areas-list">
                    {location.areas.join(' • ')}
                  </div>
                </div>

                <div className="instructor-preview">
                  <div className="instructor-count-badge">
                    <Users size={18} />
                    <span className="count-number">{location.instructorCount}</span>
                    <span className="count-text">Instructors</span>
                  </div>
                  <div className="instructor-avatars">
                    {location.instructorAvatars.map((avatar, index) => (
                      <span key={index} className="instructor-avatar-small">
                        {avatar}
                      </span>
                    ))}
                  </div>
                  <div className="availability-badge">
                    <span className="availability-dot"></span>
                    <span>Available Today</span>
                  </div>
                </div>

                <div className="location-contact">
                  <span className="contact-phone">{location.phone}</span>
                </div>

                <div className="location-action">
                  <span>Select This Location</span>
                  <ChevronRight size={20} />
                </div>
              </div>
            ))}
          </div>
        ) : !selectedInstructor ? (
          <div className="instructor-selection">

            <div className="instructors-grid">
              {getInstructorsForLocation(selectedLocation.id).map((instructor) => (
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
                        <span className="students-text">{instructor.totalStudents} students trained</span>
                      </div>
                    </div>
                  </div>

                  <div className="instructor-stats">
                    <div className="stat">
                      <Users size={16} />
                      <span>{instructor.experience} experience</span>
                    </div>
                    <div className="stat">
                      <span>✅</span>
                      <span>{instructor.successRate} success rate</span>
                    </div>
                    <div className="stat">
                      <span>👥</span>
                      <span>{instructor.totalStudents} students</span>
                    </div>
                  </div>

                  <div className="instructor-car">
                    <h4>Training Vehicle</h4>
                    <div className="car-info">
                      <span className="car-tag">
                        {instructor.car}
                      </span>
                    </div>
                  </div>

                  <div className="instructor-languages">
                    <h4>Languages</h4>
                    <div className="language-tags">
                      {instructor.languages.map((language, index) => (
                        <span key={index} className="language-tag">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="instructor-bio">
                    <p>{instructor.bio}</p>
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

                  <button
                    className="btn btn-primary book-instructor-btn"
                    onClick={() => {
                      setSelectedInstructor(instructor);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <span>Select {instructor.name.split(' ')[0]}</span>
                    <div className="btn-subtext">Choose Package Next</div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : !selectedPackage ? (
          <div className="package-selection">
            <div className="packages-content">
              <div className="packages-main">
                {/* Category Filter */}
                <div className="package-filters">
                  <h3>Filter by Package Type</h3>
                  <div className="filter-buttons">
                    <button
                      className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory('all')}
                    >
                      All Packages ({getPackagesForInstructor(selectedInstructor).length})
                    </button>
                    <button
                      className={`filter-btn ${selectedCategory === 'bde' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory('bde')}
                    >
                      BDE Courses ({getPackageCountByCategory(selectedInstructor, 'BDE')})
                    </button>
                    <button
                      className={`filter-btn ${selectedCategory === 'g1-g2' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory('g1-g2')}
                    >
                      G1 → G2 ({getPackageCountByCategory(selectedInstructor, 'G1-G2')})
                    </button>
                    <button
                      className={`filter-btn ${selectedCategory === 'g2-g' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory('g2-g')}
                    >
                      G2 → G ({getPackageCountByCategory(selectedInstructor, 'G2-G')})
                    </button>
                    <button
                      className={`filter-btn ${selectedCategory === 'senior' ? 'active' : ''}`}
                      onClick={() => setSelectedCategory('senior')}
                    >
                      Senior ({getPackageCountByCategory(selectedInstructor, 'Senior')})
                    </button>
                  </div>
                </div>

                {/* Packages organized by category or filtered */}
                {selectedCategory === 'all' ? (
                  Object.entries(getPackagesByCategory(getPackagesForInstructor(selectedInstructor))).map(([category, packages]) =>
                    packages.length > 0 && (
                      <div key={category} className="package-category-section">
                        <div className="category-header">
                          <h4 className={`category-title ${category.toLowerCase().replace('-', '')}`}>
                            {category === 'G1-G2' ? 'G1 → G2 Packages' :
                             category === 'G2-G' ? 'G2 → G Packages' :
                             category === 'BDE' ? 'BDE Certificate Courses' :
                             'Senior Packages'}
                          </h4>
                          <span className="package-count">{packages.length} packages</span>
                        </div>
                        <div className="packages-grid">
                          {packages.map((pkg) => (
                            <div key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
                              {pkg.popular && <div className="popular-badge">Most Popular</div>}

                              <div className="package-header">
                                <h3>{pkg.name}</h3>
                                <p className="package-description">{pkg.description}</p>
                                <div className="package-category">
                                  <span className={`category-badge ${pkg.category.toLowerCase()}`}>
                                    {pkg.category === 'G1-G2' ? 'G1 → G2' :
                                     pkg.category === 'G2-G' ? 'G2 → G' :
                                     pkg.category}
                                  </span>
                                </div>
                              </div>

                              <div className="package-pricing">
                                <div className="price-main">{pkg.price}</div>
                                <div className="price-note">{pkg.priceNote}</div>
                              </div>

                              <div className="package-features">
                                <h4>What's Included</h4>
                                <ul>
                                  {pkg.features.map((feature, index) => (
                                    <li key={index} className="included">
                                      <span className="feature-icon">✓</span>
                                      {feature}
                                    </li>
                                  ))}
                                  {pkg.excludedFeatures && pkg.excludedFeatures.map((feature, index) => (
                                    <li key={`excluded-${index}`} className="excluded">
                                      <span className="feature-icon">✗</span>
                                      {feature}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <button
                                className="btn btn-primary select-package-btn"
                                onClick={() => {
                                  setSelectedPackage(pkg);
                                  window.scrollTo(0, 0);
                                }}
                              >
                                Select Package
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )
                ) : (
                  <div className="packages-grid">
                    {getPackagesForInstructor(selectedInstructor).map((pkg) => (
                      <div key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
                        {pkg.popular && <div className="popular-badge">Most Popular</div>}

                        <div className="package-header">
                          <h3>{pkg.name}</h3>
                          <p className="package-description">{pkg.description}</p>
                          <div className="package-category">
                            <span className={`category-badge ${pkg.category.toLowerCase()}`}>
                              {pkg.category === 'G1-G2' ? 'G1 → G2' :
                               pkg.category === 'G2-G' ? 'G2 → G' :
                               pkg.category}
                            </span>
                          </div>
                        </div>

                        <div className="package-pricing">
                          <div className="price-main">{pkg.price}</div>
                          <div className="price-note">{pkg.priceNote}</div>
                        </div>

                        <div className="package-features">
                          <h4>What's Included</h4>
                          <ul>
                            {pkg.features.map((feature, index) => (
                              <li key={index} className="included">
                                <span className="feature-icon">✓</span>
                                {feature}
                              </li>
                            ))}
                            {pkg.excludedFeatures && pkg.excludedFeatures.map((feature, index) => (
                              <li key={`excluded-${index}`} className="excluded">
                                <span className="feature-icon">✗</span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          className="btn btn-primary select-package-btn"
                          onClick={() => {
                            setSelectedPackage(pkg);
                            window.scrollTo(0, 0);
                          }}
                        >
                          Select Package
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="packages-sidebar">
                <div className="sidebar-card">
                  <div className="sidebar-header">
                    <h3>Your Selection</h3>
                    <p>Review your choices before selecting a package</p>
                  </div>

                  <div className="selection-summary">
                    <div className="summary-item">
                      <div className="summary-label">
                        <MapPin size={16} />
                        <span>Location</span>
                      </div>
                      <div className="summary-value">
                        <strong>{selectedLocation.name}</strong>
                        <p>{selectedLocation.areas.join(', ')}</p>
                      </div>
                    </div>

                    <div className="summary-item">
                      <div className="summary-label">
                        <Users size={16} />
                        <span>Instructor</span>
                      </div>
                      <div className="summary-value">
                        <div className="instructor-summary">
                          <div className="instructor-summary-avatar">
                            <img
                              src={selectedInstructor.avatar}
                              alt={selectedInstructor.name}
                              className="summary-avatar-image"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextElementSibling.style.display = 'flex';
                              }}
                            />
                            <div className="summary-avatar-fallback">
                              {selectedInstructor.name.charAt(0)}
                            </div>
                          </div>
                          <div className="instructor-summary-info">
                            <strong>{selectedInstructor.name}</strong>
                            <p>{selectedInstructor.title}</p>
                            <div className="instructor-summary-stats">
                              <span>✅ {selectedInstructor.successRate}</span>
                              <span>👥 {selectedInstructor.totalStudents}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="contact-info">
                    <h4>Contact Information</h4>
                    <div className="contact-item">
                      <strong>Phone:</strong> {selectedLocation.phone}
                    </div>
                    <div className="contact-item">
                      <strong>Areas Served:</strong> {selectedLocation.areas.join(' • ')}
                    </div>
                  </div>

                  <div className="next-steps">
                    <h4>Next Steps</h4>
                    <div className="steps-list">
                      <div className="step-item completed">
                        <span className="step-check">✓</span>
                        <span>Location Selected</span>
                      </div>
                      <div className="step-item completed">
                        <span className="step-check">✓</span>
                        <span>Instructor Chosen</span>
                      </div>
                      <div className="step-item active">
                        <span className="step-number">3</span>
                        <span>Select Package</span>
                      </div>
                      <div className="step-item">
                        <span className="step-number">4</span>
                        <span>Schedule Lessons</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="schedule-selection">
            <div className="schedule-placeholder">
              <h3>Schedule Your Lessons</h3>
              <p>Scheduling interface will be implemented here</p>
              <div className="selected-summary">
                <h4>Your Selection:</h4>
                <p><strong>Location:</strong> {selectedLocation.name}</p>
                <p><strong>Instructor:</strong> {selectedInstructor.name}</p>
                <p><strong>Package:</strong> {selectedPackage.name} - {selectedPackage.price}</p>
              </div>
            </div>
          </div>
        )}

        <div className="booking-info">
          <div className="info-card">
            <h3>What Happens Next?</h3>
            <div className="steps">
              <div className="step">
                <span className="step-number">1</span>
                <div className="step-content">
                  <h4>Choose Your Area</h4>
                  <p>Click on your preferred region to see local instructors</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <div className="step-content">
                  <h4>Browse Available Instructors</h4>
                  <p>See all instructors in your chosen area with full profiles</p>
                </div>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <div className="step-content">
                  <h4>Complete Your Booking</h4>
                  <p>Choose your instructor and schedule your first lesson</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .book {
          background: var(--gray-50);
          padding: var(--spacing-20) 0;
          min-height: 80vh;
        }

        .section-header {
          margin-bottom: var(--spacing-16);
        }

        /* Progress Indicator */
        .booking-progress {
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: 400px;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-2);
          opacity: 0.4;
          transition: all 0.3s ease;
          background: none;
          border: none;
          cursor: default;
          font-family: inherit;
        }

        .progress-step.active {
          opacity: 1;
        }

        .progress-step.completed {
          opacity: 0.8;
        }

        .progress-step.clickable {
          cursor: pointer;
        }

        .progress-step.clickable:hover {
          opacity: 1;
          transform: translateY(-2px);
        }

        .progress-step.disabled {
          cursor: default;
          opacity: 0.3;
        }

        .progress-step.completed .step-circle {
          background: var(--primary-green);
          color: white;
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
        }

        .step-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--gray-200);
          color: var(--gray-500);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: var(--font-size-sm);
          transition: all 0.3s ease;
          position: relative;
        }

        .progress-step.active .step-circle {
          background: var(--primary-green);
          color: white;
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
        }

        .progress-step span {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--gray-600);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .progress-step.active span {
          color: var(--primary-green);
        }

        .progress-line {
          width: 60px;
          height: 2px;
          background: var(--gray-200);
          margin: 0 var(--spacing-4);
        }


        .section-header p {
          color: var(--gray-600);
          font-size: var(--font-size-lg);
          max-width: 700px;
          margin: 0 auto;
        }

        .progress-container {
          display: flex;
          justify-content: center;
          margin: var(--spacing-8) 0 var(--spacing-8);
        }

        .title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1100px;
          margin: 0 auto var(--spacing-6);
        }

        .back-button-container {
          flex: 0 0 auto;
          width: 160px;
          display: flex;
          justify-content: flex-start;
        }

        .title-row h1 {
          flex: 1;
          text-align: center;
          margin: 0;
          color: var(--gray-900);
          font-size: var(--font-size-4xl);
          font-weight: 700;
        }

        .title-spacer {
          flex: 0 0 auto;
          width: 160px;
        }

        .booking-progress {
          display: flex;
          align-items: center;
          justify-content: center;
          max-width: 400px;
        }

        .back-button {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-2);
          color: var(--primary-green);
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(22, 163, 74, 0.2);
          border-radius: var(--radius-full);
          padding: var(--spacing-2) var(--spacing-4);
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          font-family: inherit;
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.1);
        }

        .back-button:hover {
          background: rgba(22, 163, 74, 0.1);
          border-color: rgba(22, 163, 74, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(22, 163, 74, 0.2);
        }

        .back-button:active {
          transform: translateY(0);
        }

        .back-button span {
          font-weight: 600;
        }

        .locations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: var(--spacing-6);
          max-width: 1100px;
          margin: 0 auto var(--spacing-16);
        }

        .instructor-selection {
          max-width: 1200px;
          margin: 0 auto;
        }

        .package-selection {
          max-width: 1400px;
          margin: 0 auto;
        }

        .packages-content {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: var(--spacing-8);
          align-items: start;
        }

        .packages-main {
          min-width: 0;
        }

        .package-filters {
          margin-bottom: var(--spacing-8);
          padding: var(--spacing-6);
          background: rgba(255, 255, 255, 0.9);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
        }

        .package-filters h3 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-lg);
          font-weight: 600;
        }

        .filter-buttons {
          display: flex;
          gap: var(--spacing-3);
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: var(--spacing-3) var(--spacing-4);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: var(--radius-lg);
          background: rgba(255, 255, 255, 0.9);
          color: var(--gray-700);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .filter-btn:hover {
          background: rgba(22, 163, 74, 0.1);
          border-color: rgba(22, 163, 74, 0.3);
          color: var(--primary-green);
        }

        .filter-btn.active {
          background: var(--primary-green);
          border-color: var(--primary-green);
          color: white;
          font-weight: 600;
        }

        .package-category-section {
          margin-bottom: var(--spacing-12);
        }

        .category-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--spacing-6);
          padding-bottom: var(--spacing-4);
          border-bottom: 2px solid rgba(0, 0, 0, 0.05);
        }

        .category-title {
          color: var(--gray-900);
          margin: 0;
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .category-title.bde {
          color: var(--primary-green);
        }

        .category-title.g1g2 {
          color: #eab308;
        }

        .category-title.g2g {
          color: #3b82f6;
        }

        .category-title.senior {
          color: #9333ea;
        }

        .package-count {
          background: rgba(0, 0, 0, 0.05);
          color: var(--gray-600);
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--spacing-6);
          margin-bottom: var(--spacing-8);
        }

        .packages-sidebar {
          position: sticky;
          top: var(--spacing-8);
        }

        .sidebar-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
        }

        .sidebar-header {
          margin-bottom: var(--spacing-6);
          text-align: center;
          padding-bottom: var(--spacing-4);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .sidebar-header h3 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-2) 0;
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .sidebar-header p {
          color: var(--gray-600);
          margin: 0;
          font-size: var(--font-size-sm);
        }

        .selection-summary {
          margin-bottom: var(--spacing-6);
        }

        .summary-item {
          margin-bottom: var(--spacing-6);
          padding-bottom: var(--spacing-4);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .summary-item:last-child {
          border-bottom: none;
          margin-bottom: 0;
        }

        .summary-label {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          color: var(--primary-green);
          font-weight: 600;
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-3);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .summary-value strong {
          color: var(--gray-900);
          font-size: var(--font-size-base);
          font-weight: 600;
          display: block;
          margin-bottom: var(--spacing-1);
        }

        .summary-value p {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          margin: 0;
          line-height: 1.4;
        }

        .instructor-summary {
          display: flex;
          gap: var(--spacing-3);
          align-items: center;
        }

        .instructor-summary-avatar {
          flex-shrink: 0;
        }

        .summary-avatar-image {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(22, 163, 74, 0.2);
        }

        .summary-avatar-fallback {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(22, 163, 74, 0.1);
          color: var(--primary-green);
          display: none;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--font-size-lg);
          border: 2px solid rgba(22, 163, 74, 0.2);
        }

        .instructor-summary-info {
          flex: 1;
          min-width: 0;
        }

        .instructor-summary-info strong {
          font-size: var(--font-size-base);
          margin-bottom: var(--spacing-1);
        }

        .instructor-summary-info p {
          font-size: var(--font-size-xs);
          color: var(--primary-green);
          font-weight: 600;
          margin-bottom: var(--spacing-2);
        }

        .instructor-summary-stats {
          display: flex;
          gap: var(--spacing-3);
          font-size: var(--font-size-xs);
          color: var(--gray-600);
        }

        .contact-info {
          margin-bottom: var(--spacing-6);
          padding: var(--spacing-4);
          background: rgba(22, 163, 74, 0.03);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(22, 163, 74, 0.1);
        }

        .contact-info h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-3) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .contact-item {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-2);
          line-height: 1.4;
        }

        .contact-item:last-child {
          margin-bottom: 0;
        }

        .contact-item strong {
          color: var(--gray-800);
          font-weight: 600;
        }

        .next-steps h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .steps-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-3);
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          padding: var(--spacing-2);
          border-radius: var(--radius-md);
          transition: all 0.2s ease;
        }

        .step-item.completed {
          background: rgba(22, 163, 74, 0.05);
          color: var(--primary-green);
        }

        .step-item.active {
          background: rgba(22, 163, 74, 0.1);
          color: var(--primary-green);
          font-weight: 600;
        }

        .step-check {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--primary-green);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-xs);
          font-weight: 700;
          flex-shrink: 0;
        }

        .step-number {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--gray-200);
          color: var(--gray-500);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-xs);
          font-weight: 700;
          flex-shrink: 0;
        }

        .step-item.active .step-number {
          background: var(--primary-green);
          color: white;
        }

        .step-item span:last-child {
          font-size: var(--font-size-sm);
        }

        .package-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          position: relative;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .package-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(22, 163, 74, 0.2);
        }

        .package-card.popular {
          border-color: rgba(22, 163, 74, 0.4);
          box-shadow:
            0 8px 32px rgba(22, 163, 74, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .popular-badge {
          position: absolute;
          top: var(--spacing-4);
          right: var(--spacing-4);
          background: var(--primary-green);
          color: white;
          padding: var(--spacing-2) var(--spacing-4);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .package-header {
          margin-bottom: var(--spacing-6);
        }

        .package-header h3 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-2) 0;
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .package-description {
          color: var(--gray-600);
          margin: 0 0 var(--spacing-3) 0;
          line-height: 1.5;
        }

        .package-category {
          margin-top: var(--spacing-2);
        }

        .category-badge {
          display: inline-block;
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .category-badge.bde {
          background: rgba(34, 197, 94, 0.1);
          color: var(--primary-green);
          border: 1px solid rgba(34, 197, 94, 0.2);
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

        .package-pricing {
          margin-bottom: var(--spacing-6);
          padding-bottom: var(--spacing-6);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .price-main {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          color: var(--primary-green);
          line-height: 1;
        }

        .price-note {
          font-size: var(--font-size-sm);
          color: var(--gray-500);
          font-weight: 500;
          margin-top: var(--spacing-1);
        }

        .package-features {
          margin-bottom: var(--spacing-8);
        }

        .package-features h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-4) 0;
          font-size: var(--font-size-base);
          font-weight: 600;
        }

        .package-features ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .package-features li {
          padding: var(--spacing-2) 0;
          position: relative;
          padding-left: var(--spacing-6);
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
        }

        .package-features li.included {
          color: var(--gray-600);
        }

        .package-features li.excluded {
          color: var(--gray-400);
        }

        .package-features .feature-icon {
          position: absolute;
          left: 0;
          font-weight: bold;
          width: var(--spacing-4);
          text-align: center;
        }

        .package-features li.included .feature-icon {
          color: var(--primary-green);
        }

        .package-features li.excluded .feature-icon {
          color: var(--gray-400);
        }

        .select-package-btn {
          width: 100%;
          font-size: var(--font-size-base);
          font-weight: 600;
          padding: var(--spacing-4) var(--spacing-6);
          border-radius: var(--radius-xl);
          transition: all 0.2s ease;
        }

        .select-package-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(22, 163, 74, 0.4);
        }

        .schedule-selection {
          max-width: 800px;
          margin: 0 auto;
        }

        .schedule-placeholder {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-12);
          text-align: center;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }

        .schedule-placeholder h3 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .selected-summary {
          background: rgba(22, 163, 74, 0.05);
          border-radius: var(--radius-lg);
          padding: var(--spacing-6);
          margin-top: var(--spacing-8);
          text-align: left;
        }

        .selected-summary h4 {
          color: var(--gray-900);
          margin: 0 0 var(--spacing-4) 0;
        }

        .selected-summary p {
          color: var(--gray-600);
          margin: var(--spacing-2) 0;
        }

        .instructors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: var(--spacing-6);
          margin-bottom: var(--spacing-16);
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

        .instructor-car,
        .instructor-languages {
          margin-bottom: var(--spacing-6);
        }

        .instructor-car h4,
        .instructor-languages h4 {
          color: var(--gray-800);
          margin: 0 0 var(--spacing-3) 0;
          font-size: var(--font-size-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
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

        .instructor-bio {
          margin-bottom: var(--spacing-6);
        }

        .instructor-bio p {
          color: var(--gray-600);
          line-height: 1.6;
          margin: 0;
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
          display: flex;
          flex-direction: column;
          gap: var(--spacing-1);
          position: relative;
          overflow: hidden;
        }

        .book-instructor-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(22, 163, 74, 0.4);
        }

        .book-instructor-btn:active {
          transform: translateY(0);
        }

        .btn-subtext {
          font-size: var(--font-size-xs);
          font-weight: 500;
          opacity: 0.9;
          margin-top: 2px;
        }

        .location-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-2xl);
          padding: var(--spacing-8);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow:
            0 8px 32px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }

        .location-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 16px 48px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(22, 163, 74, 0.3);
        }

        .location-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
          margin-bottom: var(--spacing-4);
        }

        .location-icon {
          color: var(--primary-green);
        }

        .location-header h3 {
          color: var(--gray-900);
          margin: 0;
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .location-description {
          color: var(--gray-600);
          margin-bottom: var(--spacing-4);
          line-height: 1.6;
        }

        .location-areas {
          margin-bottom: var(--spacing-4);
        }

        .areas-label {
          color: var(--gray-800);
          font-size: var(--font-size-sm);
          font-weight: 600;
          display: block;
          margin-bottom: var(--spacing-2);
        }

        .areas-list {
          color: var(--gray-600);
          font-size: var(--font-size-sm);
          line-height: 1.5;
        }

        .instructor-preview {
          margin-bottom: var(--spacing-4);
          padding: var(--spacing-4);
          background: rgba(22, 163, 74, 0.05);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(22, 163, 74, 0.1);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-3);
        }

        .instructor-count-badge {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          color: var(--primary-green);
          font-weight: 600;
        }

        .count-number {
          font-size: var(--font-size-xl);
          font-weight: 700;
        }

        .count-text {
          font-size: var(--font-size-sm);
        }

        .instructor-avatars {
          display: flex;
          gap: var(--spacing-2);
          justify-content: center;
        }

        .instructor-avatar-small {
          font-size: 1.2rem;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          border: 2px solid rgba(22, 163, 74, 0.3);
          transition: all 0.2s ease;
        }

        .instructor-avatar-small:hover {
          transform: scale(1.1);
          border-color: var(--primary-green);
        }

        .availability-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-2);
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--primary-green);
        }

        .availability-dot {
          width: 8px;
          height: 8px;
          background: #22c55e;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            opacity: 1;
          }
        }

        .location-contact {
          margin-bottom: var(--spacing-6);
        }

        .contact-phone {
          color: var(--primary-green);
          font-weight: 600;
          font-size: var(--font-size-base);
        }

        .location-action {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--primary-green);
          font-weight: 600;
          padding-top: var(--spacing-4);
          border-top: 1px solid rgba(0, 0, 0, 0.05);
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

        @media (max-width: 768px) {
          .back-button-container {
            display: none;
          }

          .booking-progress {
            max-width: 320px;
            margin: var(--spacing-6) auto var(--spacing-8);
          }

          .progress-step span {
            font-size: 10px;
          }

          .step-circle {
            width: 32px;
            height: 32px;
            font-size: 12px;
          }

          .progress-line {
            width: 40px;
            margin: 0 var(--spacing-2);
          }

          .locations-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-4);
          }

          .location-card {
            padding: var(--spacing-6);
          }

          .instructor-preview {
            padding: var(--spacing-3);
          }

          .instructor-count-badge {
            justify-content: center;
          }

          .count-number {
            font-size: var(--font-size-lg);
          }

          .instructors-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-4);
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
            flex-direction: column;
            align-items: center;
          }

          .specialty-tags,
          .certification-list {
            justify-content: center;
          }

          .book-instructor-btn {
            padding: var(--spacing-4);
          }

          .steps {
            grid-template-columns: 1fr;
          }

          .step {
            flex-direction: column;
            text-align: center;
          }

          .packages-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-6);
          }

          .packages-sidebar {
            position: static;
            order: -1;
          }

          .sidebar-card {
            padding: var(--spacing-6);
          }

          .packages-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-4);
          }

          .package-card {
            padding: var(--spacing-6);
          }

          .instructor-summary {
            flex-direction: column;
            text-align: center;
          }

          .instructor-summary-stats {
            justify-content: center;
          }

          .package-filters {
            padding: var(--spacing-4);
            margin-bottom: var(--spacing-6);
          }

          .filter-buttons {
            justify-content: center;
            gap: var(--spacing-2);
          }

          .filter-btn {
            padding: var(--spacing-2) var(--spacing-3);
            font-size: var(--font-size-xs);
            flex: 1;
            min-width: 0;
            text-align: center;
          }

          .category-header {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: var(--spacing-2);
          }

          .category-title {
            font-size: var(--font-size-lg);
          }
        }
      `}</style>
    </section>
  );
};

export default Book;