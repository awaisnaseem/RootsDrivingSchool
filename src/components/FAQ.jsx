import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqData = [
    {
      question: "Do I Need A G1 Before I Start The BDE Course?",
      answer: "Yes, you can take the online portion only before you get your G1 as long as you have turned 16, or your birthday is within 2 month of the course date. We require a G1 copy on file at the office before any in-car lessons can be taught."
    },
    {
      question: "Is The Beginner Driver Education Course MTO Certified?",
      answer: "Yes! Our Digital BDE program is MTO certified! This means it meets or exceeds the standards of all licensed driving schools."
    },
    {
      question: "What If I Miss An In-Car Lesson?",
      answer: "If you miss an in-car lesson please contact your driving instructor at least 24 hours in advance to avoid a cancellation fee. Lessons will be made up in-car and can be scheduled directly with your instructor."
    },
    {
      question: "How Long Do I Have To Finish The BDE Course?",
      answer: "The MTO allows for 1 year from the date of enrollment into the online course to complete the course. If you do not complete the course within one year you will be required to take the entire course again."
    },
    {
      question: "Would I Be Able To Use The Instructor's Car For Road Test?",
      answer: "We offer the road test package which includes one hour refresher lesson before the road test and the usage of the car for the road test."
    },
    {
      question: "Where Do I Go To Book My Road Test?",
      answer: "You can visit www.drivetest.ca or call 1.888.570.6110. If you'd like you can call our office directly and we can assist you in booking your test as well."
    },
    {
      question: "Are Payment Plans Available?",
      answer: "Absolutely! Payment plans are available for the Beginner Driving Certificate Program (BDE Course) and the Advance Driving Certificate Program. You can pay half of the course fee when you start either the 10 hours of flexible interactive training hours or the 20 hours of classroom training (WHICH EVER COMES FIRST). You then pay the outstanding fees on your 1st in-car lesson."
    },
    {
      question: "How Much Discount Will I Get On My Insurance With BDE?",
      answer: "Insurance discounts vary depending on your insurance company, driving record, age, type of car, etc. Contact your Insurance Company or broker for specific information."
    },
    {
      question: "How Long Will It Take Before I Get My Certificate?",
      answer: "You should get your certificate within 48 hours."
    },
    {
      question: "Do I Receive A Certificate For Every Driver Training Program?",
      answer: "No. You will only be certified ON-LINE for the Beginner Driving Certificate Program (BDE Course) or the Advance Driving Certificate Program."
    },
    {
      question: "What If I Required Proof Of Course Completion?",
      answer: "Students wanting proof of driving course completion for possible insurance discounts and have been processed through on-line certification transactions need to obtain their DRIVER LICENCE HISTORY. This is done by request through the MTO at any of the LOCAL LICENSING centers. The Driver License History (DLH) search can only be requested by the driver license holder, as it contains personal information. The application must be signed by the applicant. Cost to apply for the DLH is $12.00"
    }
  ];

  return (
    <section id="faq" className="faq section">
      <div className="container">
        <div className="section-header text-center">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about our driving courses and services</p>
        </div>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggleItem(index)}
                aria-expanded={openItems[index] || false}
              >
                <span>{item.question}</span>
                {openItems[index] ? (
                  <Minus size={20} />
                ) : (
                  <Plus size={20} />
                )}
              </button>
              {openItems[index] && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h3>Still have questions?</h3>
          <p>Contact us directly and we'll be happy to help!</p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Milton & Halton Region:</strong>
              <p>(647) 887-2723</p>
              <p>info@rootsdriving.ca</p>
            </div>
            <div className="contact-item">
              <strong>Kitchener & Waterloo:</strong>
              <p>(905) 462-6418</p>
              <p>info@rootsdriving.ca</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .faq {
          background: var(--gray-50);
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

        .faq-list {
          max-width: 800px;
          margin: 0 auto var(--spacing-16);
        }

        .faq-item {
          background: var(--white);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-4);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        .faq-question {
          width: 100%;
          padding: var(--spacing-6);
          background: none;
          border: none;
          text-align: left;
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--gray-900);
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .faq-question:hover {
          background: var(--gray-50);
        }

        .faq-question svg {
          color: var(--primary-green);
          flex-shrink: 0;
        }

        .faq-answer {
          padding: 0 var(--spacing-6) var(--spacing-6);
          border-top: 1px solid var(--gray-200);
        }

        .faq-answer p {
          color: var(--gray-700);
          line-height: 1.6;
          margin: 0;
          padding-top: var(--spacing-4);
        }

        .faq-contact {
          text-align: center;
          background: var(--white);
          padding: var(--spacing-12);
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-lg);
        }

        .faq-contact h3 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-4);
        }

        .faq-contact > p {
          color: var(--gray-600);
          margin-bottom: var(--spacing-8);
          font-size: var(--font-size-lg);
        }

        .contact-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-8);
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-item {
          text-align: left;
        }

        .contact-item strong {
          color: var(--primary-green);
          font-size: var(--font-size-lg);
          display: block;
          margin-bottom: var(--spacing-2);
        }

        .contact-item p {
          margin: var(--spacing-1) 0;
          color: var(--gray-700);
        }

        @media (max-width: 768px) {
          .faq-question {
            font-size: var(--font-size-base);
            padding: var(--spacing-4);
          }

          .faq-answer {
            padding: 0 var(--spacing-4) var(--spacing-4);
          }

          .contact-info {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .contact-item {
            text-align: center;
          }

          .faq-contact {
            padding: var(--spacing-8);
          }
        }
      `}</style>
    </section>
  );
};

export default FAQ;