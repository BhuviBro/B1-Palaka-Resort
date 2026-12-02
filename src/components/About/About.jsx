import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import { getPhotoByPrefix } from '../../utils/photos';
import styles from './About.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const mainImgRef = useRef(null);
  const secondImgRef = useRef(null);
  const countersRef = useRef([]);

  const mainPhotoUrl = getPhotoByPrefix('resort', 0); // resort-1
  const secondPhotoUrl = getPhotoByPrefix('lawn', 0); // lawn-1

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        countersRef.current.forEach((el, index) => {
          if (el && resortData.stats[index]) {
            el.textContent = resortData.stats[index].value;
          }
        });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop: Slow, progressive reveal while scrolling into view; finish cleanly as section fits
      mm.add('(min-width: 900px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 12%',
            scrub: 1.25,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.min(1, self.progress * 1.05);
              countersRef.current.forEach((el, index) => {
                if (!el || !resortData.stats[index]) return;
                const targetValue = resortData.stats[index].value;
                el.textContent = Math.floor(targetValue * p);
              });
            },
          },
        });

        tl.from(`.${styles.header} > *`, {
          y: 36,
          opacity: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
        })
          .fromTo(
            mainImgRef.current,
            { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', scale: 1.12 },
            { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', scale: 1, duration: 0.85, ease: 'power2.out' },
            '-=0.1'
          )
          .from(
            secondImgRef.current,
            { y: 42, opacity: 0, scale: 0.94, duration: 0.6, ease: 'power2.out' },
            '-=0.25'
          )
          .from(
            `.${styles.paragraph}`,
            { y: 30, opacity: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' },
            '-=0.3'
          )
          .from(
            `.${styles.statCard}`,
            { y: 34, opacity: 0, duration: 0.65, stagger: 0.18, ease: 'power2.out' },
            '-=0.1'
          );
      });

      // Mobile: Slow scrubbed per-block reveals as each enters the viewport
      mm.add('(max-width: 899px)', () => {
        gsap.from(`.${styles.header} > *`, {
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

        gsap.from(`.${styles.visualCol}`, {
          y: 40,
          opacity: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: `.${styles.visualCol}`,
            start: 'top 96%',
            end: 'top 32%',
            scrub: 1.1,
          },
        });

        gsap.from(`.${styles.paragraph}`, {
          y: 32,
          opacity: 0,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: `.${styles.textCol}`,
            start: 'top 96%',
            end: 'top 32%',
            scrub: 1.1,
          },
        });

        gsap.from(`.${styles.statCard}`, {
          y: 34,
          opacity: 0,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: `.${styles.statsRow}`,
            start: 'top 96%',
            end: 'top 38%',
            scrub: 1.1,
            onUpdate: (self) => {
              countersRef.current.forEach((el, index) => {
                if (!el || !resortData.stats[index]) return;
                const targetValue = resortData.stats[index].value;
                el.textContent = Math.floor(targetValue * self.progress);
              });
            },
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="about" className={styles.aboutSection} aria-label="About Palaka Resorts">
      <div className={`container ${styles.container}`}>
        {/* Centered Section Header */}
        <div className={styles.header}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>{resortData.about.eyebrow}</span>
            <span className={styles.goldLine} />
          </div>
          <h2 className={styles.title}>{resortData.about.title}</h2>
        </div>

        <div className={styles.grid}>
          {/* Left Column: Visual Collage with Asymmetric Parallax */}
          <div className={styles.visualCol}>
            <div className={styles.mainImageContainer}>
              <img
                ref={mainImgRef}
                src={mainPhotoUrl}
                alt="Palaka Resorts Waterway and Architecture"
                className={styles.mainImage}
                loading="lazy"
              />
              <div className={styles.imageGoldFrame} />
            </div>

            <div ref={secondImgRef} className={styles.secondImageContainer}>
              <img
                src={secondPhotoUrl}
                alt="Palaka Manicured Lawns"
                className={styles.secondImage}
                loading="lazy"
              />
              <div className={styles.secondImageBadge}>
                <span className={styles.badgeNumber}>100%</span>
                <span className={styles.badgeText}>Natural Sanctuary</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Animated Counters */}
          <div className={styles.textContent}>
            <div className={styles.paragraphs}>
              {resortData.about.paragraphs.map((para, i) => (
                <p key={i} className={styles.paragraph}>
                  {para}
                </p>
              ))}
            </div>

            {/* Animated Counters Row */}
            <div className={styles.statsRow}>
              {resortData.stats.map((stat, i) => (
                <div key={i} className={styles.statCard}>
                  <div className={styles.statValueRow}>
                    {stat.prefix && <span className={styles.statSuffix}>{stat.prefix}</span>}
                    <span
                      ref={(el) => (countersRef.current[i] = el)}
                      className={styles.statNumber}
                    >
                      0
                    </span>
                    <span className={styles.statSuffix}>{stat.suffix}</span>
                  </div>
                  <h4 className={styles.statLabel}>{stat.label}</h4>
                  <p className={styles.statDesc}>{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

