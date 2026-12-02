import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import ResortPolicies from './ResortPolicies';
import styles from './Packages.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Packages() {
  const sectionRef = useRef(null);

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

        tl.from(`.${styles.header} > *`, {
          y: 36,
          opacity: 0,
          duration: 0.6,
          stagger: 0.18,
          ease: 'power2.out',
        }).from(
          `.${styles.card}`,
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

        gsap.utils.toArray(`.${styles.card}`).forEach((card) => {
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

  return (
    <section ref={sectionRef} id="packages" className={styles.packagesSection} aria-label="Resort Packages">
      <div className={`container ${styles.container}`}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Curated Getaways</span>
            <span className={styles.goldLine} />
          </div>
          <h2 className={styles.title}>All-Inclusive Experience Packages</h2>
          <p className={styles.subtitle}>
            Choose between an exhilarating day-out escape or an overnight stay with all meals, pool, and activities included.
          </p>
        </div>

        {/* Cards Grid */}
        <div className={styles.cardsGrid}>
          {resortData.packages.map((pkg) => {
            const whatsappLink = `https://wa.me/${resortData.whatsapp}?text=${encodeURIComponent(pkg.whatsappMsg)}`;

            return (
              <div
                key={pkg.id}
                className={`${styles.card} ${pkg.isPopular ? styles.popularCard : ''}`}
              >
                {pkg.isPopular && (
                  <div className={styles.popularBadge}>
                    <span>Most Popular</span>
                  </div>
                )}

                <div className={styles.cardHeader}>
                  <h3 className={styles.packageName}>{pkg.name}</h3>
                  <span className={styles.packageSubtitle}>{pkg.subtitle}</span>
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>{pkg.price}</span>
                    {pkg.taxNote && <span className={styles.taxNote}>{pkg.taxNote}</span>}
                  </div>
                  {pkg.advanceNote && (
                    <div className={styles.advanceBadge}>
                      <span className={styles.advanceDot} />
                      <span>{pkg.advanceNote}</span>
                    </div>
                  )}
                  <p className={styles.packageDescription}>{pkg.description}</p>
                </div>

                <div className={styles.divider} />

                {/* Features List */}
                <ul className={styles.featuresList}>
                  {pkg.features.map((feature, i) => (
                    <li key={i} className={styles.featureItem}>
                      <svg
                        className={styles.checkIcon}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.cardFooter}>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.enquireBtn} ${pkg.isPopular ? styles.popularBtn : ''}`}
                  >
                    <span>Enquire on WhatsApp</span>
                    <span className={styles.btnArrow}>→</span>
                  </a>
                  <span className={styles.guaranteeText}>Instant confirmation via WhatsApp</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

