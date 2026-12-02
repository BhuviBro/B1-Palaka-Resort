import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import { getPhotosByPrefix } from '../../utils/photos';
import styles from './Rooms.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Rooms() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // Active photo index inside each room card gallery
  const [photoIndex, setPhotoIndex] = useState({
    'deluxe-room': 0,
    'premium-cottage': 0,
  });

  // Prepare rooms with their respective photos
  const rooms = resortData.rooms.map((room) => {
    const photos = getPhotosByPrefix(room.photoPrefix);
    return {
      ...room,
      photos: photos.length > 0 ? photos : [],
    };
  });

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const mm = gsap.matchMedia();

      // Desktop: Slow progressive reveal while scrolling into view; finish right as section fits
      mm.add('(min-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 12%',
            scrub: 1.25,
            invalidateOnRefresh: true,
          },
        });

        tl.from(`.${styles.headerContainer} > *`, {
          y: 36,
          opacity: 0,
          duration: 0.6,
          stagger: 0.18,
          ease: 'power2.out',
        }).from(
          `.${styles.roomCard}`,
          {
            y: 44,
            opacity: 0,
            duration: 0.85,
            stagger: 0,
            ease: 'power2.out',
          },
          '-=0.15'
        );
      });

      // Mobile: Slow scrubbed header and per-card entrance as each enters viewport
      mm.add('(max-width: 899px)', () => {
        gsap.from(`.${styles.headerContainer} > *`, {
          y: 36,
          opacity: 0,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 96%',
            end: 'top 35%',
            scrub: 1.1,
          },
        });

        gsap.utils.toArray(`.${styles.roomCard}`).forEach((card) => {
          gsap.from(card, {
            y: 44,
            opacity: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'top 35%',
              scrub: 1.1,
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  const nextPhoto = (roomId, max) => {
    setPhotoIndex((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] + 1) % max,
    }));
  };

  const prevPhoto = (roomId, max) => {
    setPhotoIndex((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] - 1 + max) % max,
    }));
  };

  return (
    <section ref={sectionRef} id="rooms" className={styles.roomsSection} aria-label="Resort Accommodations">
      {/* Centered Section Header */}
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.eyebrowWrapper}>
          <span className={styles.goldLine} />
          <span className={styles.eyebrow}>Accommodations</span>
          <span className={styles.goldLine} />
        </div>
        <h2 className={styles.title}>Private Villas &amp; Serene Cottages</h2>
      </div>

      {/* Luxury Cards Grid */}
      <div className={`container ${styles.gridContainer}`}>
        <div className={styles.grid}>
          {rooms.map((room) => {
            const currentImgIndex = photoIndex[room.id] || 0;
            const currentImgUrl = room.photos[currentImgIndex] || room.photos[0];
            const whatsappMsg = `Hi Palaka Resorts! I would like to check availability for the ${room.name} (${room.price}). Please share details.`;
            const whatsappLink = `https://wa.me/${resortData.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <article key={room.id} className={styles.roomCard}>
                {/* Visual Media Showcase */}
                <div className={styles.mediaContainer}>
                  <img
                    src={currentImgUrl}
                    alt={`${room.name} Interior or Exterior`}
                    className={styles.roomImage}
                    loading="lazy"
                  />
                  <div className={styles.imageOverlay} />

                  {/* Category Pill */}
                  <span className={styles.categoryPill}>{room.category}</span>

                  {/* Photo Switcher Arrows (if room has multiple photos) */}
                  {room.photos.length > 1 && (
                    <div className={styles.photoControls}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          prevPhoto(room.id, room.photos.length);
                        }}
                        className={styles.photoNavBtn}
                        aria-label="Previous photo"
                      >
                        ‹
                      </button>
                      <span className={styles.photoCounter}>
                        {currentImgIndex + 1} / {room.photos.length}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          nextPhoto(room.id, room.photos.length);
                        }}
                        className={styles.photoNavBtn}
                        aria-label="Next photo"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>

                {/* Details & Inclusions */}
                <div className={styles.cardContent}>
                  <div className={styles.titlePriceRow}>
                    <h3 className={styles.roomName}>{room.name}</h3>
                    <span className={styles.roomPrice}>{room.price}</span>
                  </div>

                  <p className={styles.roomDescription}>{room.description}</p>

                  {/* Amenities / Specs Pills */}
                  <div className={styles.specsRow}>
                    {room.specs.map((spec, idx) => (
                      <span key={idx} className={styles.specPill}>
                        • {spec}
                      </span>
                    ))}
                  </div>

                  <div className={styles.actionRow}>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.bookRoomBtn}
                    >
                      Book Room on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

