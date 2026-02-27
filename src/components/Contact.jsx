import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    experience: '',
    preferredTime: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        experience: '',
        preferredTime: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header text-center">
          <h2>Get Started Today</h2>
          <p>Ready to begin your driving journey? Contact us to book your first lesson or ask any questions.</p>

          <div className="quick-contact">
            <div className="quick-contact-item">
              <Phone size={20} />
              <div className="contact-details">
                <div className="contact-label">Milton & Halton Region</div>
                <strong>(647) 887-2723</strong>
              </div>
            </div>
            <div className="quick-contact-item">
              <Phone size={20} />
              <div className="contact-details">
                <div className="contact-label">Kitchener & Waterloo</div>
                <strong>(905) 462-6418</strong>
              </div>
            </div>
            <div className="quick-contact-item">
              <Mail size={20} />
              <div className="contact-details">
                <div className="contact-label">Email us anytime</div>
                <strong>info@rootsdriving.ca</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>We're here to help you start your driving journey. Reach out to us through any of the following methods:</p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-text">
                  <h4>Milton & Halton Region</h4>
                  <p>(647) 887-2723</p>
                  <span>info@rootsdriving.ca</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-text">
                  <h4>Kitchener & Waterloo</h4>
                  <p>(905) 462-6418</p>
                  <span>info@rootsdriving.ca</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-text">
                  <h4>Service Areas</h4>
                  <p>Milton, Oakville, Burlington, Halton Hills<br />Kitchener, Waterloo, Cambridge, Guelph<br />Mississauga, Brampton, Orangeville</p>
                  <span>We come to you!</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Clock size={24} />
                </div>
                <div className="contact-text">
                  <h4>Booking Available</h4>
                  <p>24/7 Online Booking System<br />Flexible Scheduling<br />Evening & Weekend Lessons</p>
                  <span>Book at your convenience</span>
                </div>
              </div>
            </div>

            <div className="map-placeholder">
              <div className="map-content">
                <MapPin size={40} />
                <h4>Service Coverage</h4>
                <p>We provide driving lessons across Halton region and adjacent areas</p>
              </div>
            </div>
          </div>

          <div className="booking-form">
            <h3>Get In Touch</h3>

            {isSubmitted ? (
              <div className="success-message">
                <CheckCircle size={48} />
                <h4>Thank You!</h4>
                <p>Your booking request has been submitted. We'll contact you within 24 hours to confirm your lesson.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service Type *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="bde">BDE Certificate Course</option>
                      <option value="individual-g1-g2">Individual G1 to G2 Lessons</option>
                      <option value="individual-g2-g">Individual G2 to G Lessons</option>
                      <option value="road-test">Road Test Package</option>
                      <option value="refresher">Refresher Program</option>
                      <option value="senior">Senior's Package</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="experience">Driving Experience</label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                    >
                      <option value="">Select experience level</option>
                      <option value="none">Complete beginner (need G1)</option>
                      <option value="g1">Have G1 license</option>
                      <option value="g2">Have G2 license</option>
                      <option value="senior">Senior driver</option>
                      <option value="refresher">Need refresher training</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="preferredTime">Preferred Time</label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                    >
                      <option value="">Select preferred time</option>
                      <option value="morning">Morning (8AM-12PM)</option>
                      <option value="afternoon">Afternoon (12PM-5PM)</option>
                      <option value="evening">Evening (5PM-8PM)</option>
                      <option value="weekend">Weekends</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Additional Information</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Tell us about your goals, any concerns, or special requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-large">
                  <Send size={20} />
                  Send Booking Request
                </button>

                <p className="form-note">
                  * Required fields. We'll contact you within 24 hours to confirm your lesson details.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact {
          background: var(--white);
        }

        .section-header {
          margin-bottom: var(--spacing-16);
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

        .quick-contact {
          display: flex;
          justify-content: center;
          gap: var(--spacing-8);
          margin-top: var(--spacing-8);
          padding: var(--spacing-6);
          background: var(--gray-50);
          border-radius: var(--radius-xl);
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .quick-contact-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
        }

        .quick-contact-item svg {
          color: var(--primary-green);
          flex-shrink: 0;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
        }

        .contact-label {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
          font-weight: 500;
          margin-bottom: var(--spacing-1);
        }

        .quick-contact-item strong {
          color: var(--gray-900);
          font-size: var(--font-size-base);
          line-height: 1;
          font-weight: 600;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-16);
        }

        .contact-info h3 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .contact-info > p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-8);
        }

        .contact-details {
          margin-bottom: var(--spacing-8);
        }

        .contact-item {
          display: flex;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-6);
        }

        .contact-icon {
          background: var(--primary-green);
          color: var(--white);
          padding: var(--spacing-3);
          border-radius: var(--radius-lg);
          flex-shrink: 0;
        }

        .contact-text h4 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-1);
        }

        .contact-text p {
          color: var(--gray-700);
          margin-bottom: var(--spacing-1);
        }

        .contact-text span {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
        }

        .map-placeholder {
          background: var(--gray-100);
          border-radius: var(--radius-xl);
          padding: var(--spacing-8);
          text-align: center;
          border: 2px dashed var(--gray-300);
        }

        .map-content {
          color: var(--gray-500);
        }

        .map-content h4 {
          color: var(--gray-700);
          margin: var(--spacing-4) 0 var(--spacing-2);
        }

        .booking-form {
          background: var(--gray-50);
          padding: var(--spacing-8);
          border-radius: var(--radius-xl);
        }

        .booking-form h3 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-6);
          text-align: center;
        }

        .success-message {
          text-align: center;
          color: var(--primary-green);
          padding: var(--spacing-8);
        }

        .success-message h4 {
          color: var(--gray-900);
          margin: var(--spacing-4) 0 var(--spacing-2);
        }

        .success-message p {
          color: var(--gray-600);
          margin: 0;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-4);
        }

        .form-group {
          margin-bottom: var(--spacing-4);
        }

        .form-group label {
          display: block;
          color: var(--gray-700);
          font-weight: 500;
          margin-bottom: var(--spacing-2);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: var(--spacing-3);
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-base);
          transition: border-color 0.2s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-green);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .booking-form .btn-large {
          width: 100%;
          margin: var(--spacing-6) 0 var(--spacing-4);
        }

        .form-note {
          text-align: center;
          color: var(--gray-500);
          font-size: var(--font-size-sm);
          margin: 0;
        }

        @media (max-width: 768px) {
          .quick-contact {
            flex-direction: column;
            gap: var(--spacing-4);
            padding: var(--spacing-4);
            text-align: center;
          }

          .quick-contact-item {
            justify-content: center;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-12);
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .booking-form {
            padding: var(--spacing-6);
          }

          .contact-item {
            flex-direction: column;
            text-align: center;
            align-items: center;
          }

          .contact-icon {
            align-self: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;