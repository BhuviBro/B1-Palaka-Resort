import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import { getPhotoByPrefix } from '../../utils/photos';
import GoldIcon from '../common/GoldIcon';
import styles from './Dining.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Dining() {
  const sectionRef = useRef(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const diningPhoto1 = getPhotoByPrefix('dining', 0); // dining-1 (Dining Hall Pavilion)
  const diningPhoto2 = getPhotoByPrefix('dining', 1); // dining-2 (Fresh Buffet Spread)

  const photos = [
    { url: diningPhoto1, title: 'Scenic Open-Breeze Dining Pavilion', label: 'Dining Pavilion' },
    { url: diningPhoto2, title: 'Freshly Prepared Regional Buffet', label: 'Buffet Spread' },
  ];

  const meals = [
    {
      id: 'breakfast',
      icon: 'breakfast',
      title: 'Morning Breakfast Spread',
      time: '8:00 AM – 10:00 AM',
      description: 'Hot steamed idlis, crisp dosas, kesari bath, seasonal fruits, and freshly brewed South Indian filter coffee & tea.',
    },
    {
      id: 'lunch',
      icon: 'dining',
      title: 'Lavish Lunch Buffet (Veg & Non-Veg)',
      time: '1:00 PM – 3:30 PM',
      description: 'Unlimited regional Karnataka curries, country chicken & fish gravies, fragrant biryani, paneer gravies, rasam, rotis & sweets.',
    },
    {
      id: 'tea',
      icon: 'coffee',
      title: 'Evening High-Tea & Snacks',
      time: '5:00 PM – 6:30 PM',
      description: 'Piping hot filter coffee & spiced tea served with freshly fried regional evening pakodas and waterfront savories.',
    },
    {
      id: 'dinner',
      icon: 'dinner',
      title: 'Grand Dinner & Bonfire Night',
      time: '8:00 PM – 10:30 PM',
      description: 'Rich dinner buffet (Veg & Non-Veg) accompanied by a cozy open-air bonfire with music under starry night skies.',
    },
  ];

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Header reveals gradually as section enters viewport
      gsap.from(`.${styles.sectionHeader} > *`, {
        y: 36,
        opacity: 0,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'top 25%',
          scrub: 1.2,
        },
      });

      // Split panels reveal together cleanly as balanced columns
      const gridTl = gsap.timeline({
        scrollTrigger: {
          trigger: `.${styles.splitGrid}`,
          start: 'top 95%',
          end: 'top 20%',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      });

      gridTl
        .from(`.${styles.visualShowcase}`, {
          y: 36,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
        })
        .from(
          `.${styles.feastCardsCol}`,
          {
            y: 42,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
          },
          '-=0.3'
        );

      // Auxiliary cards reveal smoothly as bottom strip enters view
      gsap.from(`.${styles.auxCard}`, {
        y: 34,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.auxiliaryStrip}`,
          start: 'top 96%',
          end: 'top 38%',
          scrub: 1.15,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="dining"
      className={styles.diningSection}
      aria-label="Dining, Included Meals and Bar Lounge"
    >
      <div className={styles.ambientGlow} />

      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Bar &amp; Culinary Pavilion</span>
            <span className={`${styles.goldLine} ${styles.reverse}`} />
          </div>
          <h2 className={styles.headline}>
            Regional Veg &amp; Non-Veg Feasts <span>+ Bar Attached</span>
          </h2>
          <p className={styles.description}>
            Every overnight stay includes 4 hearty meal services: lunch buffet, evening high-tea &amp; snacks, dinner, and morning breakfast. Prepared fresh with authentic Karnataka spices and local ingredients.
          </p>
        </div>

        {/* Split Grid: Visual Showcase Left, 4-Meal Service Cards Right */}
        <div className={styles.splitGrid}>
          {/* Left: Interactive Visual Frame */}
          <div className={styles.visualShowcase}>
            <div className={styles.showcaseFrame}>
              <img
                src={photos[activePhotoIdx].url}
                alt={photos[activePhotoIdx].title}
                className={styles.showcaseImg}
                loading="lazy"
              />
              <div className={styles.showcaseOverlay} />

              {/* Floating Accolade Badge */}
              <div className={styles.floatingBadge}>
                <GoldIcon name="sparkle" size={14} className={styles.floatingBadgeIcon} />
                <span className={styles.floatingBadgeText}>4 Meal Services Included</span>
              </div>

              {/* View Switcher Pills */}
              <div className={styles.switcherBar}>
                {photos.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`${styles.switchBtn} ${activePhotoIdx === idx ? styles.active : ''}`}
                    onClick={() => setActivePhotoIdx(idx)}
                    aria-label={`View ${p.label}`}
                  >
                    <GoldIcon name={idx === 0 ? 'dining' : 'food'} size={14} />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Highlights Below Image */}
            <div className={styles.showcaseSpecsRow}>
              <div className={styles.specPill}>
                <GoldIcon name="dining" size={18} className={styles.specPillIcon} />
                <span>Buffet Veg &amp; Non-Veg</span>
              </div>
              <div className={styles.specPill}>
                <GoldIcon name="bar" size={18} className={styles.specPillIcon} />
                <span>Bar Attached Restaurant</span>
              </div>
            </div>
          </div>

          {/* Right: The 4 Meal Services Schedule */}
          <div className={styles.feastCardsCol}>
            {meals.map((meal) => (
              <div key={meal.id} className={styles.mealServiceCard}>
                <div className={styles.iconCircle}>
                  <GoldIcon name={meal.icon} size={22} />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardTopRow}>
                    <h3 className={styles.mealTitle}>{meal.title}</h3>
                    <span className={styles.timingBadge}>{meal.time}</span>
                  </div>
                  <p className={styles.mealItemsText}>{meal.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auxiliary Strip: Bar Attached, Starters on Order, Hall Policy */}
        <div className={styles.auxiliaryStrip}>
          <div className={styles.auxCard}>
            <GoldIcon name="bar" size={24} className={styles.auxIcon} />
            <div>
              <h4 className={styles.auxTitle}>Bar Attached Restaurant</h4>
              <p className={styles.auxDesc}>
                Bar attached restaurant available on property. Chilled drinks &amp; beverages served. <em>(Outside drinks strictly not allowed)</em>
              </p>
            </div>
          </div>

          <div className={styles.auxCard}>
            <GoldIcon name="starter" size={24} className={styles.auxIcon} />
            <div>
              <h4 className={styles.auxTitle}>Starters on Order</h4>
              <p className={styles.auxDesc}>
                Chef's special crispy pepper chicken, dam fish fry, paneer tikka, and hot appetizers made freshly on order.
              </p>
            </div>
          </div>

          <div className={styles.auxCard}>
            <GoldIcon name="bonfire" size={24} className={styles.auxIcon} />
            <div>
              <h4 className={styles.auxTitle}>Bonfire with Music</h4>
              <p className={styles.auxDesc}>
                Gather under the stars every evening from 7:30 PM to 10:30 PM for a cozy wood bonfire with ambient music.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
