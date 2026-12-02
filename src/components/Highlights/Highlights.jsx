import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import { getPhotoByPrefix } from '../../utils/photos';
import GoldIcon from '../common/GoldIcon';
import styles from './Highlights.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Highlights() {
  const sectionRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Map each highlight to primary & secondary photo URLs and WhatsApp link
  const items = resortData.highlights.map((h, i) => ({
    ...h,
    photoUrl: getPhotoByPrefix(h.photoPrefix, 0),
    secondaryPhotoUrl: getPhotoByPrefix(h.photoPrefix, 1),
    whatsappLink: `https://wa.me/${resortData.whatsapp}?text=${encodeURIComponent(
      `Hi Palaka Resorts! I would like to know more about the ${h.title} experience (${h.timing} • ${h.location}). Please share details and availability.`
    )}`,
  }));

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const mm = gsap.matchMedia();

      // Desktop: Reveal header & frame progressively before pinned slide sequence starts
      mm.add('(min-width: 900px)', () => {
        const totalSteps = items.length;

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
            y: 36,
            opacity: 0,
            duration: 0.6,
            stagger: 0.18,
            ease: 'power2.out',
          })
          .from(
            `.${styles.narrativeCol}`,
            {
              y: 42,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
            },
            '-=0.15'
          )
          .from(
            `.${styles.imageCol}`,
            {
              y: 48,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
            },
            '-=0.25'
          );

        // Set initial clip paths on image slides
        items.forEach((_, idx) => {
          if (idx !== 0) {
            gsap.set(`.${styles.imageSlide}[data-index="${idx}"]`, {
              clipPath: 'inset(100% 0% 0% 0%)',
              scale: 1.15,
              opacity: 1,
            });
          } else {
            gsap.set(`.${styles.imageSlide}[data-index="0"]`, {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
            });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: 'top top',
            end: `+=${totalSteps * 120}%`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const current = Math.min(
                Math.floor(self.progress * totalSteps),
                totalSteps - 1
              );
              setActiveIdx(current);
            },
          },
        });

        // Sequence dramatic curtain wipe and text transitions
        items.forEach((_, idx) => {
          if (idx === 0) return;

          // Gallery image transition: curtain wipe + scale down
          tl.to(
            `.${styles.imageSlide}[data-index="${idx}"]`,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            `step-${idx}`
          );

          // Outgoing image: subtle zoom + dim
          tl.to(
            `.${styles.imageSlide}[data-index="${idx - 1}"]`,
            {
              scale: 1.06,
              opacity: 0.35,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            `step-${idx}`
          );

          // Outgoing text: slides up with soft blur
          tl.to(
            `.${styles.textSlide}[data-index="${idx - 1}"]`,
            {
              opacity: 0,
              y: -35,
              filter: 'blur(8px)',
              duration: 0.5,
              ease: 'power2.in',
            },
            `step-${idx}`
          );

          // Incoming text: slides in from bottom, clearing blur
          tl.fromTo(
            `.${styles.textSlide}[data-index="${idx}"]`,
            { opacity: 0, y: 35, filter: 'blur(8px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.75,
              ease: 'power2.out',
            },
            `step-${idx}+=0.3`
          );
        });
      });

      // Mobile: Scrubbed header and horizontal track entrance
      mm.add('(max-width: 899px)', () => {
        gsap.from(`.${styles.mobileHeader} > *`, {
          y: 34,
          opacity: 0,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: `.${styles.mobileContainer}`,
            start: 'top 96%',
            end: 'top 35%',
            scrub: 1.1,
          },
        });

        gsap.from(`.${styles.mobileList}`, {
          y: 44,
          opacity: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: `.${styles.mobileList}`,
            start: 'top 96%',
            end: 'top 32%',
            scrub: 1.1,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleTabClick = (idx) => {
    setActiveIdx(idx);
    // On desktop, scroll smoothly to the corresponding step in the pinned section
    if (window.innerWidth >= 900 && pinWrapperRef.current) {
      const st = ScrollTrigger.getById?.('highlights-pin') || ScrollTrigger.getAll().find(t => t.trigger === pinWrapperRef.current);
      if (st) {
        const targetScroll = st.start + (st.end - st.start) * (idx / (items.length - 1));
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  return (
    <section ref={sectionRef} id="highlights" className={styles.highlightsSection} aria-label="Resort Highlights">
      {/* ======================================================== */}
      {/* DESKTOP PINNED EXPERIENCE */}
      {/* ======================================================== */}
      <div ref={pinWrapperRef} className={styles.desktopPinContainer}>
        {/* Centered Desktop Section Header */}
        <div className={styles.desktopHeader}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Signature Experiences</span>
            <span className={styles.goldLine} />
          </div>
          <h2 className={styles.desktopHeading}>What Awaits at Palaka</h2>
        </div>

        <div className={`container ${styles.desktopGrid}`}>
          {/* Left Column: Switching Narrative & Detailed Specs */}
          <div className={styles.narrativeCol}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.goldCounter}>Experience 0{activeIdx + 1} of 0{items.length}</span>
            </div>

            {/* Elegant Hairline Progress Rail */}
            <div className={styles.progressRail}>
              <div
                className={styles.progressBar}
                style={{ width: `${((activeIdx + 1) / items.length) * 100}%` }}
              />
            </div>

            {/* Content Stack - Minimal, Clean Luxury */}
            <div className={styles.textSlidesStack}>
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  data-index={idx}
                  className={`${styles.textSlide} ${idx === 0 ? styles.firstSlide : ''}`}
                >
                  <div className={styles.categoryPill}>
                    <span className={styles.categoryIcon}>
                      <GoldIcon name={item.icon} size={16} />
                    </span>
                    <span className={styles.categoryBadge}>{item.badge}</span>
                    <span className={styles.categoryDot}>•</span>
                    <span className={styles.categoryTiming}>{item.timing}</span>
                  </div>

                  <h2 className={styles.itemTitle}>{item.title}</h2>
                  <span className={styles.itemTagline}>{item.tagline}</span>
                  <p className={styles.itemDesc}>{item.description}</p>

                  <div className={styles.actionsRow}>
                    <a
                      href={item.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.enquireBtn}
                    >
                      <span>Enquire on WhatsApp</span>
                      <span className={styles.arrowIcon}>→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Crossfading Photos */}
          <div className={styles.imageCol}>
            <div className={styles.imageFrame}>
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  data-index={idx}
                  className={`${styles.imageSlide} ${idx === 0 ? styles.initialImage : ''}`}
                >
                  <img
                    src={item.photoUrl}
                    alt={item.title}
                    className={styles.slideImg}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                  <div className={styles.imageGradientOverlay} />
                  
                  {/* Floating Badges */}
                  <div className={styles.floatingMediaMeta}>
                    <span className={styles.floatingIcon}>
                      <GoldIcon name={item.icon} size={22} />
                    </span>
                    <div>
                      <strong className={styles.floatingTitle}>{item.title}</strong>
                      <span className={styles.floatingTiming}>{item.timing}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className={styles.goldBorderAccent} />
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE STACKED LIST FALLBACK */}
      {/* ======================================================== */}
      <div className={styles.mobileContainer}>
        <div className={`container`}>
          <div className={styles.mobileHeader}>
            <div className={styles.eyebrowWrapper}>
              <span className={styles.goldLine} />
              <span className={styles.eyebrow}>Signature Experiences</span>
              <span className={styles.goldLine} />
            </div>
            <h2 className={styles.mobileHeading}>What Awaits at Palaka</h2>
            <p className={styles.mobileSub}>All activities, watersports, and meals curated for relaxation and joy.</p>
            <span className={styles.mobileSwipeHint}>← Swipe horizontally to explore experiences →</span>
          </div>

          <div className={styles.mobileList}>
            {items.map((item, idx) => (
              <article key={item.id} className={styles.mobileCard}>
                <div className={styles.mobileCardMedia}>
                  <img
                    src={item.photoUrl}
                    alt={item.title}
                    className={styles.mobileCardImg}
                    loading="lazy"
                  />
                  <span className={styles.mobileCardTag}>
                    <GoldIcon name={item.icon} size={14} style={{ marginRight: '5px' }} /> 0{idx + 1} / 0{items.length}
                  </span>
                  <span className={styles.mobileBadgeTag}>{item.badge}</span>
                </div>
                <div className={styles.mobileCardBody}>
                  <div className={styles.mobileTimingRow}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <GoldIcon name="calendar" size={13} /> {item.timing}
                    </span>
                  </div>
                  <h3 className={styles.mobileCardTitle}>{item.title}</h3>
                  <span className={styles.mobileTagline}>{item.tagline}</span>
                  <p className={styles.mobileCardDesc}>{item.description}</p>

                  <a
                    href={item.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mobileEnquireBtn}
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
