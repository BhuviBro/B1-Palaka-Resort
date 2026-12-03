import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import wsCruise from '../../assets/photos/watersports/watersports-3.png';
import wsSpeedboat from '../../assets/photos/watersports/watersports-1.png';
import wsKayak from '../../assets/photos/watersports/watersports-2.png';
import wsBumper from '../../assets/photos/watersports/watersports-4.png';
import wsBanana from '../../assets/photos/watersports/watersports-6.png';
import GoldIcon from '../common/GoldIcon';
import styles from './WaterActivitiesTeaser.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WaterActivitiesTeaser({ onExploreMore }) {
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeIdx, setActiveIdx] = useState(1);

  const activities = [
    {
      id: 'cruise',
      title: 'Scenic Cruise Boat Voyage',
      badge: 'Complimentary with Stay',
      tagline: 'Guided morning & sunset cruise over tranquil waters',
      description: 'Included in every room and cottage stay. Relax aboard our guided cruise voyage across the expansive backwaters of Sri Ramadevara Dam, taking in misty water vistas and bird sanctuaries.',
      features: ['1 Free Ride Included with Stay', 'Certified Life Jackets for All', 'Panoramic Reservoir Views'],
      imgUrl: wsCruise,
    },
    {
      id: 'speedboat',
      title: 'High-Speed Boat Sprint',
      badge: 'High Adrenaline',
      tagline: 'Slice dramatic wake across open reservoir waters',
      description: 'Feel the rush of wind and crystal water spray as our high-powered speedboats carve swift turns across the mirrored backwaters with certified safety captains.',
      features: ['Certified Boat Pilot Included', 'International Life Jacket Mandatory', 'High Energy Turns'],
      imgUrl: wsSpeedboat,
    },
    {
      id: 'kayak',
      title: 'Scenic Kayaking Excursion',
      badge: 'Serene & Scenic',
      tagline: 'Glide peacefully across calm mirrored channels',
      description: 'Paddle at your own pace alongside lush coconut riverbanks and granite rocky outcrops. Perfect for nature lovers, couples, and serene bird photography.',
      features: ['Single & Tandem Kayaks Available', 'Lightweight Paddles & Briefing', 'Tranquil River Exploration'],
      imgUrl: wsKayak,
    },
    {
      id: 'bumper',
      title: 'Inflatable Bumper Tube Ride',
      badge: 'Spins & Bounces',
      tagline: 'Hold tight for high-energy donut tube spins',
      description: 'Skim, bounce, and drift across water ripples as our speedboat pulls your inflatable tube through exhilarating turns, spins, and refreshing spray!',
      features: ['Double-Stitched Safety Grab Handles', 'Exciting Donut Skim & Bounces', 'Pure Thrill for Youth & Adults'],
      imgUrl: wsBumper,
    },
    {
      id: 'banana',
      title: 'Giant Banana Boat Ride',
      badge: 'Group Adventure',
      tagline: 'The ultimate group laugh & splash adventure',
      description: 'Team up aboard our multi-rider banana inflatable. Perfect for friends, families, and corporate outings looking for synchronized splashes and shared memories.',
      features: ['6 to 8 Riders Capacity', 'Instant Favorite for Group Getaways', 'Certified Safety Pilot'],
      imgUrl: wsBanana,
    },
  ];

  const totalActivities = activities.length;

  const stepCarousel = (dir) => {
    setActiveIdx((prev) => (prev + dir + totalActivities) % totalActivities);
  };

  const jumpToCard = (targetIdx) => {
    if (targetIdx === activeIdx) return;
    setActiveIdx(targetIdx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      stepCarousel(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const getCircularOffset = (idx) => {
    let offset = idx - activeIdx;
    if (offset > totalActivities / 2) offset -= totalActivities;
    if (offset < -totalActivities / 2) offset += totalActivities;
    return offset;
  };

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const topTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'top 20%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      topTl
        .from(`.${styles.sectionHeader} > *`, {
          y: 36,
          opacity: 0,
          duration: 0.6,
          stagger: 0.18,
          ease: 'power2.out',
        })
        .from(
          `.${styles.safetyPill}`,
          {
            y: 26,
            opacity: 0,
            duration: 0.5,
            stagger: 0.16,
            ease: 'power2.out',
          },
          '-=0.15'
        )
        .from(
          `.${styles.controlsBar}`,
          {
            y: 24,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.1'
        );

      gsap.from(`.${styles.carouselWrapper}`, {
        y: 44,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.carouselWrapper}`,
          start: 'top 95%',
          end: 'top 24%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      gsap.from(`.${styles.ctaBox}`, {
        y: 36,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.ctaBox}`,
          start: 'top 96%',
          end: 'top 42%',
          scrub: 1.15,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="water-activities"
      className={styles.teaserSection}
      aria-label="Water Sports and Activities Showcase"
    >
      <div className={styles.ambientGlow} />

      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Hemavathi River Expeditions</span>
            <span className={`${styles.goldLine} ${styles.reverse}`} />
          </div>
          <h2 className={styles.headline}>
            Adventures on <span>Sri Ramadevara Backwaters</span>
          </h2>
          <p className={styles.description}>
            From high-speed adrenaline spray to tranquil sunset kayaking along pristine riverbanks, experience Karnataka's premier freshwater adventure hub with certified life safety jackets and expert rescue captains.
          </p>
        </div>

        {/* Safety Badges Row */}
        <div className={styles.safetyPillsRow}>
          <div className={styles.safetyPill}>
            <GoldIcon name="id" size={15} className={styles.safetyPillIcon} />
            <span>International Life Jackets Provided</span>
          </div>
          <div className={styles.safetyPill}>
            <GoldIcon name="watersports" size={15} className={styles.safetyPillIcon} />
            <span>Certified Water Rescue Pilots</span>
          </div>
          <div className={styles.safetyPill}>
            <GoldIcon name="sparkle" size={15} className={styles.safetyPillIcon} />
            <span>1 Cruise Boat Included With Stay</span>
          </div>
          <div className={styles.safetyPill}>
            <GoldIcon name="prohibited" size={15} className={styles.safetyPillIcon} />
            <span>100% Strict Zero Alcohol Policy</span>
          </div>
        </div>

        {/* Controls Bar: Swipe Hint + Active Dots */}
        <div className={styles.controlsBar}>
          <div className={styles.swipeHint}>
            <span className={styles.hintIcon}>←</span>
            <span>Use arrows or swipe to spotlight an activity</span>
            <span className={styles.hintIcon}>→</span>
          </div>

          <div className={styles.dotsGroup}>
            {activities.map((act, i) => (
              <button
                key={act.id}
                type="button"
                className={`${styles.dotBtn} ${activeIdx === i ? styles.activeDot : ''}`}
                onClick={() => jumpToCard(i)}
                aria-label={`Jump to ${act.title}`}
                title={act.title}
              />
            ))}
          </div>
        </div>

        {/* 3-Card Circular Loop Stage with Left/Right Side Arrows (Zero Scrollbars / Zero Slivers) */}
        <div
          className={styles.carouselWrapper}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className={`${styles.sideArrowBtn} ${styles.leftArrow}`}
            onClick={() => stepCarousel(-1)}
            aria-label="Previous Water Activity"
            title="Previous Activity"
          >
            ‹
          </button>

          <div className={styles.cardsViewport}>
            <div className={styles.cardsStage}>
              {activities.map((act, idx) => {
                const offset = getCircularOffset(idx);
                const isCenter = offset === 0;
                const isAdjacent = Math.abs(offset) === 1;
                const slotClass = isCenter
                  ? styles.activeCard
                  : isAdjacent
                    ? styles.sideCard
                    : styles.hiddenCard;

                return (
                  <div
                    key={act.id}
                    className={`${styles.card} ${slotClass}`}
                    data-offset={offset}
                    data-active={isCenter}
                    style={{ '--slot-offset': offset }}
                    onClick={() => !isCenter && isAdjacent && jumpToCard(idx)}
                  >
                    <div className={styles.cardMediaWrap}>
                      <img src={act.imgUrl} alt={act.title} className={styles.cardImg} loading="lazy" />
                      <div className={styles.cardMediaOverlay} />
                      <span className={styles.cardBadge}>{act.badge}</span>
                      <span className={styles.cardNumber}>0{idx + 1} / 0{activities.length}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{act.title}</h3>
                      <span className={styles.cardTagline}>{act.tagline}</span>
                      <p className={styles.cardDesc}>{act.description}</p>
                      <div className={styles.cardFeatures}>
                        {act.features.map((feat, i) => (
                          <div key={i} className={styles.featureItem}>
                            <span className={styles.featureBullet}>✦</span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className={`${styles.sideArrowBtn} ${styles.rightArrow}`}
            onClick={() => stepCarousel(1)}
            aria-label="Next Water Activity"
            title="Next Activity"
          >
            ›
          </button>
        </div>

        {/* Explore More CTA Strip */}
        <div className={styles.ctaBox}>
          <div className={styles.ctaText}>
            <h3 className={styles.ctaTitle}>Ready for the Ultimate Waterfront Thrill?</h3>
            <p className={styles.ctaSubtitle}>
              Explore our complete range of water adventures, detailed guidelines, group rates, and interactive WhatsApp booking calculator.
            </p>
          </div>
          <button
            type="button"
            className={styles.exploreBtn}
            onClick={onExploreMore}
            aria-label="Explore All Water Activities"
          >
            <span>Explore All Water Activities</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
