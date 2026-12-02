import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import styles from './Reviews.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Reviews() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const reviews = resortData.reviews;

  // Triplicate reviews to ensure a seamless infinite scrolling runway
  const displayReviews = [...reviews, ...reviews, ...reviews];

  // Smooth continuous auto-scroll ticker
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animId;
    const speed = 0.75; // Buttery smooth luxury speed (pixels per frame)

    const step = () => {
      const track = trackRef.current;
      if (track && !isPaused) {
        track.scrollLeft += speed;

        const oneSetWidth = track.scrollWidth / 3;
        // Loop back seamlessly when scrolling past the first set
        if (track.scrollLeft >= oneSetWidth * 2) {
          track.scrollLeft -= oneSetWidth;
        } else if (track.scrollLeft <= 0) {
          track.scrollLeft += oneSetWidth;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'top 16%',
          scrub: 1.25,
          invalidateOnRefresh: true,
        },
      });

      tl.from(`.${styles.headerTop} > *`, {
        y: 36,
        opacity: 0,
        duration: 0.6,
        stagger: 0.18,
        ease: 'power2.out',
      })
        .from(
          `.${styles.navControls}`,
          {
            y: 26,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.15'
        )
        .from(
          `.${styles.carouselContainer}`,
          {
            y: 44,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.15'
        );
    },
    { scope: sectionRef }
  );

  const scrollPrev = () => {
    if (trackRef.current) {
      const cardWidth = window.innerWidth < 768 ? 300 : 400;
      trackRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
  };

  const scrollNext = () => {
    if (trackRef.current) {
      const cardWidth = window.innerWidth < 768 ? 300 : 400;
      trackRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="reviews" className={styles.reviewsSection} aria-label="Guest Reviews">
      <div className={`container ${styles.container}`}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <div className={styles.eyebrowWrapper}>
              <span className={styles.goldLine} />
              <span className={styles.eyebrow}>Guest Experiences</span>
              <span className={styles.goldLine} />
            </div>
            <h2 className={styles.title}>Reflections from the Waterfront</h2>
            <p className={styles.subtitle}>
              Real stories from families, couples, and travelers who found peace and adventure at Palaka.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className={styles.navControls}>
            <button
              type="button"
              onClick={scrollPrev}
              className={styles.arrowBtn}
              aria-label="Previous review"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className={styles.arrowBtn}
              aria-label="Next review"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Track with Edge Gradient Masks */}
      <div
        className={styles.carouselContainer}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div ref={trackRef} className={styles.scrollTrack}>
          {displayReviews.map((review, idx) => (
            <article key={`${review.id}-${idx}`} className={styles.reviewCard}>
              {/* Card Header: Rating & Trip Type */}
              <div className={styles.cardHeader}>
                <div className={styles.starsRow} aria-label="5 out of 5 stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className={styles.star}>★</span>
                  ))}
                </div>
                <span className={styles.tripBadge}>{review.tripType || review.badge}</span>
              </div>

              {/* Quote Comment */}
              <div className={styles.quoteWrapper}>
                <span className={styles.quoteMark}>“</span>
                <p className={styles.comment}>{review.comment}</p>
              </div>

              {/* Author Info */}
              <div className={styles.authorMeta}>
                <div className={styles.authorAvatar}>
                  {review.author.charAt(0)}
                </div>
                <div className={styles.authorText}>
                  <strong className={styles.authorName}>{review.author}</strong>
                  <span className={styles.authorCity}>{review.city}</span>
                </div>
                <span className={styles.verifiedCheck}>✓ Verified</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
