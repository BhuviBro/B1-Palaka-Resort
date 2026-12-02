import { useRef, useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getPhotoByPrefix, getGalleryPhotos } from '../../utils/photos';
import styles from './Gallery.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Gallery() {
  const sectionRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const mobileSliderRef = useRef(null);
  const isScrollingProgrammatically = useRef(false);

  // Active index & continuous rotary scroll position
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotaryPos, setRotaryPos] = useState(0);

  // All photos for Lightbox
  const allGalleryPhotos = getGalleryPhotos();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(0);

  // Curated 8 luxury photos covering all key aspects of Palaka Resorts
  const curatedPhotos = [
    {
      id: 'watersports-1',
      title: 'Backwaters Kayaking',
      category: 'Water Sports',
      description: 'Gliding along the serene backwaters of Hemavathi Dam in dawn mist.',
      url: getPhotoByPrefix('watersports', 0),
    },
    {
      id: 'cottage-1',
      title: 'Heritage Tiled Cottage',
      category: 'Cottages',
      description: 'Traditional Mangalore-tile roof architecture enveloped by emerald palm groves.',
      url: getPhotoByPrefix('cottage', 0),
    },
    {
      id: 'pool-1',
      title: 'Azure Swimming Pool',
      category: 'Pool Oasis',
      description: 'Crystal-clear leisure waters framed by teak loungers and coconut tree shadows.',
      url: getPhotoByPrefix('pool', 0),
    },
    {
      id: 'dining-1',
      title: 'Authentic Karnataka Feast',
      category: 'Dining',
      description: 'Wholesome vegetarian regional specialties prepared fresh with local ingredients.',
      url: getPhotoByPrefix('dining', 0),
    },
    {
      id: 'resort-1',
      title: 'Dam Pathways & Grounds',
      category: 'Resort Grounds',
      description: 'Scenic cycling and walking pathways winding alongside the river breeze.',
      url: getPhotoByPrefix('resort', 0),
    },
    {
      id: 'lawn-1',
      title: 'Starry Campfire Nights',
      category: 'Campfire',
      description: 'Warm crackling woodfires and acoustic ambiance under the open Karnataka night sky.',
      url: getPhotoByPrefix('lawn', 0),
    },
    {
      id: 'watersports-2',
      title: 'Speedboat Adventure',
      category: 'Water Sports',
      description: 'High-octane splashes and adrenaline rides guided by certified safety crew.',
      url: getPhotoByPrefix('watersports', 1),
    },
    {
      id: 'cottage-2',
      title: 'Serene Cottage Interior',
      category: 'Cottages',
      description: 'Spacious high-ceiling villa rooms designed for deep restorative rest and tranquility.',
      url: getPhotoByPrefix('cottage', 1),
    },
  ];

  const totalPhotos = curatedPhotos.length;

  // When mobile main slider scrolls horizontally, sync active index & thumbnail
  const handleMainSliderScroll = (e) => {
    if (isScrollingProgrammatically.current) return;
    const el = e.currentTarget;
    const slideWidth = el.offsetWidth;
    if (!slideWidth) return;
    const newIdx = Math.round(el.scrollLeft / slideWidth);
    const clamped = Math.max(0, Math.min(totalPhotos - 1, newIdx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
      if (mobileTrackRef.current) {
        const thumb = mobileTrackRef.current.children[clamped];
        if (thumb) {
          thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      }
    }
  };

  // Programmatically scroll mobile slider & thumbnail to selected photo
  const scrollToMobilePhoto = (idx) => {
    const clamped = Math.max(0, Math.min(totalPhotos - 1, idx));
    setActiveIndex(clamped);
    if (mobileSliderRef.current) {
      isScrollingProgrammatically.current = true;
      const slideWidth = mobileSliderRef.current.offsetWidth;
      mobileSliderRef.current.scrollTo({
        left: clamped * slideWidth,
        behavior: 'smooth',
      });
      setTimeout(() => {
        isScrollingProgrammatically.current = false;
      }, 400);
    }
    if (mobileTrackRef.current) {
      const thumb = mobileTrackRef.current.children[clamped];
      if (thumb) {
        thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  // Infinite scroll-oriented rotary dial on desktop (>= 768px)
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        // Pre-pin progressive entrance while scrolling into gallery
        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 14%',
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        entranceTl
          .from(`.${styles.desktopHeader} > *`, {
            y: 34,
            opacity: 0,
            duration: 0.6,
            stagger: 0.18,
            ease: 'power2.out',
          })
          .from(
            `.${styles.displayCol}`,
            {
              y: 42,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
            },
            '-=0.15'
          )
          .from(
            `.${styles.arcCol}`,
            {
              y: 48,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
            },
            '-=0.25'
          );

        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            // Clear entry buffer (0 to 0.08) and exit buffer (0.88 to 1.0)
            // Ensures Photo 01 and Photo 08 stop cleanly, stay visible, and don't loop endlessly
            let continuousPos;
            if (p <= 0.08) {
              continuousPos = 0;
            } else if (p >= 0.88) {
              continuousPos = totalPhotos - 1;
            } else {
              const normalized = (p - 0.08) / (0.88 - 0.08);
              continuousPos = normalized * (totalPhotos - 1);
            }
            setRotaryPos(continuousPos);
            const currentIdx = Math.min(totalPhotos - 1, Math.max(0, Math.round(continuousPos)));
            setActiveIndex(currentIdx);
          },
        });

        scrollTriggerRef.current = trigger;
        return () => {
          scrollTriggerRef.current = null;
        };
      });

      // Mobile: Slow scrubbed header, slider, and thumbnails entrance
      mm.add('(max-width: 767px)', () => {
        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 96%',
            end: 'top 25%',
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });

        mobileTl
          .from(`.${styles.mobileHeader} > *`, {
            y: 34,
            opacity: 0,
            duration: 0.55,
            stagger: 0.16,
            ease: 'power2.out',
          })
          .from(
            `.${styles.mobileSliderWrapper}`,
            {
              y: 42,
              opacity: 0,
              duration: 0.65,
              ease: 'power2.out',
            },
            '-=0.15'
          )
          .from(
            `.${styles.mobileThumbnailsRow}`,
            {
              y: 28,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
            },
            '-=0.15'
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [totalPhotos] }
  );

  // Smooth step to an exact index
  const goToIndex = (targetIdx) => {
    const clamped = Math.max(0, Math.min(totalPhotos - 1, targetIdx));
    setActiveIndex(clamped);
    setRotaryPos(clamped);

    if (scrollTriggerRef.current && window.innerWidth >= 768) {
      const st = scrollTriggerRef.current;
      const targetProgress = 0.08 + (clamped / (totalPhotos - 1)) * (0.88 - 0.08);
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  // Lightbox Handlers
  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }, []);

  const showNextLightbox = useCallback(() => {
    setActiveLightboxIndex((prev) => (prev + 1) % allGalleryPhotos.length);
  }, [allGalleryPhotos.length]);

  const showPrevLightbox = useCallback(() => {
    setActiveLightboxIndex((prev) => (prev - 1 + allGalleryPhotos.length) % allGalleryPhotos.length);
  }, [allGalleryPhotos.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextLightbox();
      if (e.key === 'ArrowLeft') showPrevLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, closeLightbox, showNextLightbox, showPrevLightbox]);

  // Current active display photo
  const activePhoto = curatedPhotos[activeIndex] || curatedPhotos[0];

  // Slot generator for desktop arc: clamps baseIndex and always keeps slots (-3 to +3) filled
  const baseIndex = Math.min(totalPhotos - 1, Math.max(0, Math.floor(rotaryPos)));
  const frac = rotaryPos - Math.floor(rotaryPos);
  const visibleSlots = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section ref={sectionRef} id="gallery" className={styles.gallerySection} aria-label="Glimpses of Palaka Life">
      {/* ======================================================== */}
      {/* DESKTOP PINNED EXPERIENCE (MATCHING HIGHLIGHTS EXACTLY)  */}
      {/* ======================================================== */}
      <div className={styles.desktopPinContainer}>
        {/* Centered Desktop Section Header */}
        <div className={styles.desktopHeader}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Visual Chronicle</span>
            <span className={styles.goldLine} />
          </div>

          <h2 className={styles.desktopHeading}>Glimpses of Palaka Life</h2>

          <div className={styles.headerMetaRow}>
            <div className={styles.scrollGuidePill}>
              <span className={styles.scrollPulse} />
              <span className={styles.scrollGuideText}>Scroll to orbit gallery</span>
              <span className={styles.scrollGuideIcon}>↓</span>
            </div>

            <span className={styles.counterText}>
              <strong className={styles.counterCurrent}>0{activeIndex + 1}</strong>
              <span className={styles.counterSlash}>/</span>
              <span>0{totalPhotos}</span>
            </span>

            <button
              type="button"
              className={styles.browseAllBtn}
              onClick={() => openLightbox(0)}
            >
              Browse All Photos ↗
            </button>
          </div>
        </div>

        {/* Gallery Grid - Exact Container & Proportions Matching Highlights */}
        <div className={`container ${styles.desktopGrid}`}>
          {/* Left: Main "Image in Display" */}
          <div className={styles.displayCol}>
            <div className={styles.displayCard}>
              <div className={styles.imageInner}>
                <img
                  key={activePhoto.id}
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className={styles.mainDisplayImg}
                  loading="eager"
                />
                <div className={styles.displayGradientOverlay} />

                {/* Top Badge */}
                <div className={styles.categoryBadge}>
                  <span className={styles.goldDot} />
                  <span>{activePhoto.category}</span>
                </div>

                {/* Bottom Caption & Lightbox Trigger */}
                <div className={styles.captionContainer}>
                  <div className={styles.captionText}>
                    <h3 className={styles.captionTitle}>{activePhoto.title}</h3>
                    <p className={styles.captionDesc}>{activePhoto.description}</p>
                  </div>

                  <button
                    type="button"
                    className={styles.zoomBtn}
                    onClick={() => openLightbox(activeIndex)}
                    aria-label="View Fullscreen"
                  >
                    <span>View Fullscreen</span>
                    <span className={styles.zoomIcon}>↗</span>
                  </button>
                </div>
              </div>

              {/* Stately Gold Corner Accents */}
              <div className={`${styles.cornerAccent} ${styles.cornerTopLeft}`} />
              <div className={`${styles.cornerAccent} ${styles.cornerBottomRight}`} />
            </div>
          </div>

          {/* Right: Curved Orbit Arc */}
          <div className={styles.arcCol}>
            <div className={styles.arcViewport}>
              <div className={styles.thumbnailsLayer}>
                {visibleSlots.map((slot) => {
                  const diff = slot - frac;
                  // Expanded C-curve parameters for larger, well-spaced orbit thumbnails
                  const angle = diff * 0.4;
                  const R = 270;
                  const Rvert = 175;
                  const x = 350 - R * (1 - Math.cos(angle));
                  const y = 245 + Rvert * Math.sin(angle);

                  // Closer to diff = 0 is active focal image
                  const isFocal = Math.abs(diff) < 0.55;
                  const scale = isFocal ? 1.18 : Math.max(0.76, 0.98 - Math.abs(diff) * 0.08);
                  const opacity = Math.max(0.32, 1 - Math.abs(diff) * 0.22);

                  // Infinite wrap index ensuring photos are ALWAYS present
                  const photoIdx = ((baseIndex + slot) % totalPhotos + totalPhotos) % totalPhotos;
                  const photo = curatedPhotos[photoIdx];

                  return (
                    <div
                      key={`slot-${slot}-${photo.id}`}
                      className={`${styles.arcThumbnail} ${isFocal ? styles.activeThumbnail : ''}`}
                      style={{
                        transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`,
                        opacity,
                        zIndex: isFocal ? 30 : 15 - Math.min(10, Math.round(Math.abs(diff))),
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${photo.title}`}
                      onClick={() => {
                        if (isFocal) {
                          openLightbox(photoIdx);
                        } else {
                          goToIndex(photoIdx);
                        }
                      }}
                    >
                      <div className={styles.thumbImageWrapper}>
                        <img src={photo.url} alt={photo.title} className={styles.thumbImg} />
                        <div className={styles.thumbOverlay}>
                          <span className={styles.thumbNum}>0{photoIdx + 1}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE GALLERY VIEW (< 900px)                            */}
      {/* ======================================================== */}
      <div className={styles.mobileGalleryContainer}>
        <div className={`container ${styles.mobileInner}`}>
          {/* Header */}
          <div className={styles.mobileHeader}>
            <div className={styles.eyebrowWrapper}>
              <span className={styles.goldLine} />
              <span className={styles.eyebrow}>Visual Chronicle</span>
              <span className={styles.goldLine} />
            </div>
            <h2 className={styles.mobileHeading}>Glimpses of Palaka Life</h2>
            <div className={styles.mobileMetaRow}>
              <span className={styles.mobileSwipeHint}>← Swipe photos horizontally to explore →</span>
              <span className={styles.mobilePhotoCounter}>0{activeIndex + 1} / 0{totalPhotos}</span>
            </div>
          </div>

          {/* Horizontally Scrollable Main Showcase Carousel */}
          <div className={styles.mobileSliderWrapper}>
            {/* Left / Right Nav Arrows */}
            <button
              type="button"
              className={`${styles.mobileArrowBtn} ${styles.mobileArrowPrev}`}
              onClick={() => scrollToMobilePhoto((activeIndex - 1 + totalPhotos) % totalPhotos)}
              aria-label="Previous Photo"
            >
              ‹
            </button>
            <button
              type="button"
              className={`${styles.mobileArrowBtn} ${styles.mobileArrowNext}`}
              onClick={() => scrollToMobilePhoto((activeIndex + 1) % totalPhotos)}
              aria-label="Next Photo"
            >
              ›
            </button>

            <div
              className={styles.mobileSliderTrack}
              ref={mobileSliderRef}
              onScroll={handleMainSliderScroll}
            >
              {curatedPhotos.map((photo, i) => (
                <div key={`slide-${photo.id}`} className={styles.mobileSlideCard}>
                  <div className={styles.imageInner}>
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className={styles.mainDisplayImg}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                    <div className={styles.displayGradientOverlay} />

                    <div className={styles.categoryBadge}>
                      <span className={styles.goldDot} />
                      <span>{photo.category}</span>
                    </div>

                    <span className={styles.slideCounterPill}>0{i + 1} / 0{totalPhotos}</span>

                    <div className={styles.captionContainer}>
                      <div className={styles.captionText}>
                        <h3 className={styles.captionTitle}>{photo.title}</h3>
                        <p className={styles.captionDesc}>{photo.description}</p>
                      </div>
                      <button
                        type="button"
                        className={styles.zoomBtn}
                        onClick={() => openLightbox(i)}
                        aria-label="View Fullscreen"
                      >
                        <span>Fullscreen</span>
                        <span className={styles.zoomIcon}>↗</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Thumbnail Strip with Synchronized Indicator */}
          <div className={styles.mobileThumbnailsRow} ref={mobileTrackRef}>
            {curatedPhotos.map((photo, i) => {
              const isCurrent = activeIndex === i;
              return (
                <div
                  key={`mob-thumb-${photo.id}`}
                  onClick={() => scrollToMobilePhoto(i)}
                  className={`${styles.mobileThumbCard} ${isCurrent ? styles.activeMobileThumb : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to ${photo.title}`}
                >
                  <img src={photo.url} alt={photo.title} className={styles.mobileThumbImg} loading="lazy" />
                  <span className={styles.mobileThumbNum}>0{i + 1}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeLightbox}
              aria-label="Close Lightbox"
            >
              ✕
            </button>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxPrev}`}
              onClick={showPrevLightbox}
              aria-label="Previous Photo"
            >
              ‹
            </button>

            <div className={styles.lightboxImageWrapper}>
              <img
                src={allGalleryPhotos[activeLightboxIndex]?.url}
                alt={allGalleryPhotos[activeLightboxIndex]?.name}
                className={styles.lightboxImg}
              />
              <div className={styles.lightboxCaption}>
                <span className={styles.captionIndex}>
                  {activeLightboxIndex + 1} / {allGalleryPhotos.length}
                </span>
                <span className={styles.captionName}>
                  {allGalleryPhotos[activeLightboxIndex]?.name?.replace('.png', '')}
                </span>
              </div>
            </div>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxNext}`}
              onClick={showNextLightbox}
              aria-label="Next Photo"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
