import React, { useState } from 'react';
import { Star, Quote, ChevronDown, ChevronUp } from 'lucide-react';
import reviewsData from '../assets/data/reviews.json';

const Reviews = () => {
  const { reviews, averageRating, totalReviews } = reviewsData;
  const [visibleReviews, setVisibleReviews] = useState(3);

  const displayedReviews = reviews.slice(0, visibleReviews);
  const hasMoreReviews = visibleReviews < reviews.length;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? "star-filled" : "star-empty"}
      />
    ));
  };

  return (
    <section className="reviews section">
      <div className="container">
        <div className="section-header text-center">
          <h2>What Our Students Say</h2>
          <div className="google-rating">
            <div className="rating-summary">
              <div className="stars">
                {renderStars(5)}
              </div>
              <span className="rating-text">{averageRating} out of 5</span>
              <span className="review-count">({totalReviews} Google reviews)</span>
            </div>
            <p>Real reviews from our Google Business listing</p>
          </div>
        </div>

        <div className="reviews-grid">
          {displayedReviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="reviewer-details">
                    <h4>{review.name}</h4>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
                <div className="review-rating">
                  {renderStars(review.rating)}
                </div>
              </div>

              <div className="review-content">
                <Quote className="quote-icon" size={20} />
                <p>{review.text}</p>
                {review.verified && (
                  <div className="verified-badge">
                    <span>✓ Verified Google Review</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {hasMoreReviews && (
          <div className="see-more-section">
            <button
              className="see-more-btn"
              onClick={() => setVisibleReviews(prev => prev + 3)}
            >
              <ChevronDown size={20} />
              See More Reviews ({reviews.length - visibleReviews} more)
            </button>
          </div>
        )}

      </div>

      <style jsx>{`
        .reviews {
          background: var(--gray-50);
        }

        .section-header {
          margin-bottom: var(--spacing-16);
        }

        .section-header h2 {
          color: var(--gray-900);
          margin-bottom: var(--spacing-6);
        }

        .google-rating {
          margin-bottom: var(--spacing-8);
        }

        .rating-summary {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-3);
          margin-bottom: var(--spacing-2);
        }

        .stars {
          display: flex;
          gap: 2px;
        }

        .star-filled {
          color: #fbbf24;
          fill: #fbbf24;
        }

        .star-empty {
          color: var(--gray-300);
        }

        .rating-text {
          font-weight: 600;
          color: var(--gray-900);
          font-size: var(--font-size-lg);
        }

        .review-count {
          color: var(--gray-500);
        }

        .section-header p {
          color: var(--gray-600);
          font-size: var(--font-size-base);
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: var(--spacing-6);
          margin-bottom: var(--spacing-16);
        }

        .review-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: var(--spacing-6);
          box-shadow: var(--shadow-md);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          position: relative;
        }

        .review-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-4);
        }

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: var(--spacing-3);
        }

        .avatar {
          width: 40px;
          height: 40px;
          background: var(--primary-green);
          color: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: var(--font-size-lg);
        }

        .reviewer-details h4 {
          margin: 0;
          color: var(--gray-900);
          font-size: var(--font-size-base);
          font-weight: 600;
        }

        .review-date {
          color: var(--gray-500);
          font-size: var(--font-size-sm);
        }

        .review-rating {
          display: flex;
          gap: 2px;
        }

        .review-content {
          position: relative;
        }

        .quote-icon {
          color: var(--primary-green);
          margin-bottom: var(--spacing-2);
          opacity: 0.7;
        }

        .review-content p {
          color: var(--gray-700);
          line-height: 1.6;
          margin-bottom: var(--spacing-3);
          font-style: italic;
        }

        .verified-badge {
          display: inline-flex;
          align-items: center;
          background: var(--primary-green);
          color: var(--white);
          padding: var(--spacing-1) var(--spacing-2);
          border-radius: var(--radius-md);
          font-size: var(--font-size-xs);
          font-weight: 500;
        }


        .see-more-section {
          display: flex;
          justify-content: center;
          margin: var(--spacing-8) 0 var(--spacing-16);
        }

        .see-more-btn {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-2);
          background: var(--white);
          color: var(--primary-green);
          border: 2px solid var(--primary-green);
          padding: var(--spacing-3) var(--spacing-6);
          border-radius: var(--radius-full);
          font-size: var(--font-size-base);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-sm);
        }

        .see-more-btn:hover {
          background: var(--primary-green);
          color: var(--white);
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .see-more-btn:active {
          transform: translateY(0);
          box-shadow: var(--shadow-sm);
        }

        @media (max-width: 768px) {
          .reviews-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-4);
          }

          .rating-summary {
            flex-direction: column;
            gap: var(--spacing-2);
          }

          .review-header {
            flex-direction: column;
            gap: var(--spacing-3);
          }

          .review-rating {
            align-self: flex-start;
          }

        }
      `}</style>
    </section>
  );
};

export default Reviews;