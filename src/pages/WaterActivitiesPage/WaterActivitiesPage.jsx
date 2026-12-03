import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import wsSpeedboat from '../../assets/photos/watersports/watersports-1.png';
import wsKayak from '../../assets/photos/watersports/watersports-2.png';
import wsCruise from '../../assets/photos/watersports/watersports-3.png';
import wsBumper from '../../assets/photos/watersports/watersports-4.png';
import wsWatersports5 from '../../assets/photos/watersports/watersports-5.png';
import wsBanana from '../../assets/photos/watersports/watersports-6.png';
import { resortData } from '../../data/resort';
import GoldIcon from '../../components/common/GoldIcon';
import styles from './WaterActivitiesPage.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WaterActivitiesPage({ onBackToHome }) {
  const pageRef = useRef(null);
  const touchStartX = useRef(null);
  // Circular carousel state for Water Sports cards
  const [activeCardIdx, setActiveCardIdx] = useState(1);

  // Calculator State
  const [guestCount, setGuestCount] = useState(2);
  const [selectedItems, setSelectedItems] = useState({
    cruise: true,
    speedboat: true,
    kayak: false,
    bumper: false,
    banana: false,
  });

  // Lightbox Modal State
  const [lightboxImg, setLightboxImg] = useState(null);
  const [lightboxCaption, setLightboxCaption] = useState('');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const activities = [
    {
      id: 'cruise',
      title: 'Scenic Cruise Boat Voyage',
      badge: 'Complimentary with Stay',
      price: 0,
      priceLabel: 'FREE with Stay',
      tagline: 'Guided morning & sunset cruise over tranquil waters',
      description: 'Included in every room and cottage package. Relax aboard our guided cruise voyage across the expansive backwaters of Sri Ramadevara Dam, taking in misty water vistas and bird sanctuaries.',
      specs: ['1 Free Ride Included with Stay', 'Certified Life Jackets for All', 'Panoramic Reservoir Views'],
      imgUrl: wsCruise,
      whatsappText: 'Hi Palaka Resorts! I would like details on the Complimentary Cruise Boat Ride.',
    },
    {
      id: 'speedboat',
      title: 'Speed Boat Ride',
      badge: 'Speed & Spray',
      price: 200,
      priceLabel: '₹200 / head',
      tagline: 'High-octane throttle on open reservoir waters',
      description: 'Experience the rush as our high-powered speed boat carves swift turns across the mirrored waters of Sri Ramadevara reservoir, kicking up refreshing water spray.',
      specs: ['Piloted by certified rescue captains', 'High-buoyancy life jacket mandatory'],
      imgUrl: wsSpeedboat,
      whatsappText: 'Hi Palaka Resorts! I want to book the Speed Boat Ride (₹200/person).',
    },
    {
      id: 'kayak',
      title: 'Kayaking Excursion',
      badge: 'Tranquil & Scenic',
      price: 200,
      priceLabel: '₹200 / head',
      tagline: 'Glide smoothly through misty river bends',
      description: 'Paddle across serene waters surrounded by lush coconut palms and granite riverbanks. Ideal for couples, solo adventurers, and peaceful nature observation.',
      specs: ['Single & Tandem kayaks available', 'Lightweight paddles & safety briefing'],
      imgUrl: wsKayak,
      whatsappText: 'Hi Palaka Resorts! I want to book Kayaking (₹200/person).',
    },
    {
      id: 'bumper',
      title: 'Bumper Tube Ride',
      badge: 'Spins & Bounces',
      price: 300,
      priceLabel: '₹300 / head',
      tagline: 'High-energy water donut spins & drift',
      description: 'Hold on tight to the heavy-duty inflatable donut tube as the speed boat accelerates, spinning and skipping you across backwater ripples and waves!',
      specs: ['Double-stitched safety grab handles', 'Pure adrenaline laughter for youth & adults'],
      imgUrl: wsBumper,
      whatsappText: 'Hi Palaka Resorts! I want to book the Bumper Ride (₹300/person).',
    },
    {
      id: 'banana',
      title: 'Banana Boat Ride',
      badge: 'Best for Groups',
      price: 350,
      priceLabel: '₹350 / head',
      tagline: 'The classic group splash and team thrill',
      description: 'Gather your friends, colleagues, or family aboard our 6-person banana inflatable for synchronized twists, turns, and refreshing splashdowns!',
      specs: ['6 to 8 riders capacity per run', 'Instant favorite for college & corporate groups'],
      imgUrl: wsBanana,
      whatsappText: 'Hi Palaka Resorts! I want to book the Banana Ride (₹350/person).',
    },
  ];

  const calcOptions = [
    { key: 'cruise', name: 'Cruise Boat Ride (Complimentary with Stay)', price: 0, label: 'FREE (₹0)' },
    { key: 'speedboat', name: 'Speed Boat Ride', price: 200, label: '₹200 / head' },
    { key: 'kayak', name: 'Kayaking Excursion', price: 200, label: '₹200 / head' },
    { key: 'bumper', name: 'Bumper Tube Ride', price: 300, label: '₹300 / head' },
    { key: 'banana', name: 'Banana Boat Ride', price: 350, label: '₹350 / head' },
  ];

  const toggleCalcItem = (key) => {
    setSelectedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateGuests = (delta) => {
    setGuestCount((prev) => Math.max(1, Math.min(50, prev + delta)));
  };

  // Calculate grand total
  const perHeadTotal = calcOptions.reduce((acc, opt) => {
    return selectedItems[opt.key] ? acc + opt.price : acc;
  }, 0);
  const grandTotal = perHeadTotal * guestCount;

  // Selected names for WhatsApp
  const selectedNames = calcOptions.filter((opt) => selectedItems[opt.key]).map((opt) => opt.name);
  const whatsappMsg = `Hi Palaka Resorts! I would like to book Water Sports for ${guestCount} guests at Sri Ramadevara Dam.\n\nSelected Activities:\n• ${selectedNames.join('\n• ')}\n\nEstimated Total: ₹${grandTotal.toLocaleString('en-IN')} (₹${perHeadTotal}/head).\n\nPlease let me know slot timing & availability!`;
  const whatsappUrl = `https://wa.me/918792211806?text=${encodeURIComponent(whatsappMsg)}`;

  // Gallery Photos
  const galleryPhotos = [
    { url: wsSpeedboat, caption: 'Speed Boat Slicing Backwater Ripples' },
    { url: wsKayak, caption: 'Serene Kayaking by the Riverbanks' },
    { url: wsCruise, caption: 'Scenic Cruise Boat Voyage' },
    { url: wsBumper, caption: 'High-Speed Wave Spray & Turns' },
    { url: wsWatersports5, caption: 'Panoramic Dam Backwater Expanse' },
    { url: wsBanana, caption: 'Exciting Group Watersports Run' },
  ];

  const totalActivities = activities.length;

  const stepActivitiesCarousel = (dir) => {
    setActiveCardIdx((prev) => (prev + dir + totalActivities) % totalActivities);
  };

  const jumpToActivityCard = (targetIdx) => {
    if (targetIdx === activeCardIdx) return;
    setActiveCardIdx(targetIdx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      stepActivitiesCarousel(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const getCircularOffset = (idx) => {
    let offset = idx - activeCardIdx;
    if (offset > totalActivities / 2) offset -= totalActivities;
    if (offset < -totalActivities / 2) offset += totalActivities;
    return offset;
  };

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from(`.${styles.spotlightCard}`, {
        y: 44,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.spotlightCard}`,
          start: 'top 95%',
          end: 'top 22%',
          scrub: 1.2,
        },
      });

      gsap.from(`.${styles.controlsBar}, .${styles.carouselWrapper}`, {
        y: 42,
        opacity: 0,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.carouselWrapper}`,
          start: 'top 95%',
          end: 'top 24%',
          scrub: 1.2,
        },
      });

      gsap.from(`.${styles.calcSection}`, {
        y: 44,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.calcSection}`,
          start: 'top 95%',
          end: 'top 24%',
          scrub: 1.2,
        },
      });

      gsap.from(`.${styles.galleryItem}`, {
        y: 38,
        opacity: 0,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.galleryGrid}`,
          start: 'top 95%',
          end: 'top 22%',
          scrub: 1.2,
        },
      });

      gsap.from(`.${styles.safetyCard}`, {
        y: 36,
        opacity: 0,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: `.${styles.safetyGrid}`,
          start: 'top 96%',
          end: 'top 58%',
          scrub: 1.15,
        },
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className={styles.pageWrapper}>
      <div className={styles.ambientBackdrop} />

      <div className={styles.container}>
        {/* Breadcrumb Navigation below Fixed Navbar */}
        <div className={styles.breadcrumbBar}>
          <button type="button" className={styles.breadcrumbBackBtn} onClick={onBackToHome}>
            <GoldIcon name="sparkle" size={13} />
            <span>← Return to Resort Homepage</span>
          </button>
          <span className={styles.breadcrumbDivider}>/</span>
          <span className={styles.breadcrumbCurrent}>Water Activities &amp; Backwater Thrills</span>
        </div>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>Sri Ramadevara Dam Backwaters • Hassan</span>
            <span className={`${styles.goldLine} ${styles.reverse}`} />
          </div>

          <h1 className={styles.heroTitle}>
            Pure Adrenaline &amp; Serenity on <span>Pristine River Waters</span>
          </h1>

          <p className={styles.heroDesc}>
            Unleash your adventure spirit at Sri Ramadevara Dam backwaters in Holenarasipura. From heart-pounding speedboat spray to tranquil morning kayaking, all operated with certified life safety jackets and expert rescue captains.
          </p>

          <div className={styles.heroPillsRow}>
            <div className={styles.heroPill}>
              <GoldIcon name="id" size={15} />
              <span>International Life Jackets Provided</span>
            </div>
            <div className={styles.heroPill}>
              <GoldIcon name="watersports" size={15} />
              <span>Certified Water Safety Pilots</span>
            </div>
            <div className={styles.heroPill}>
              <GoldIcon name="sparkle" size={15} />
              <span>1 Free Cruise Boat Ride With Stay</span>
            </div>
            <div className={styles.heroPill}>
              <GoldIcon name="prohibited" size={15} />
              <span>100% Strict Zero Alcohol Policy</span>
            </div>
          </div>
        </section>

        {/* Complimentary Boating Spotlight Card */}
        <div className={styles.spotlightCard}>
          <div className={styles.spotlightGrid}>
            <div className={styles.spotlightImgWrap}>
              <img
                src={wsCruise}
                alt="Complimentary Cruise Boat Ride"
                className={styles.spotlightImg}
              />
              <div className={styles.spotlightOverlay} />
            </div>
            <div className={styles.spotlightBody}>
              <div className={styles.spotlightBadge}>Included in Stay Tariff</div>
              <h2 className={styles.spotlightTitle}>Complimentary Cruise Boat Voyage</h2>
              <div className={styles.spotlightPriceTag}>
                <span className={styles.freePrice}>₹0 Extra</span>
                <span className={styles.freeNote}>Included for all overnight guests</span>
              </div>
              <p className={styles.spotlightDesc}>
                Every room and cottage package at Palaka Resorts includes 1 complimentary scenic Cruise Boat Ride across the calm expanse of Sri Ramadevara Dam backwaters. Soak in pristine nature vistas, cool river breezes, and water-bird sightings.
              </p>
              <ul className={styles.spotlightFeatures}>
                <li>1 Guided Cruise Ride Included</li>
                <li>Certified Life Jackets for All</li>
                <li>Panoramic Dam Panorama</li>
                <li>Family &amp; Kids Friendly</li>
              </ul>
              <a
                href="https://wa.me/918792211806?text=Hi%20Palaka%20Resorts!%20I%20would%20like%20to%20know%20more%20about%20the%20Complimentary%20Cruise%20Boat%20Ride%20with%20Stay%20Package."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardActionBtn}
                style={{ width: 'auto', display: 'inline-flex', padding: '10px 20px', alignSelf: 'flex-start' }}
              >
                Enquire for Stay Package →
              </a>
            </div>
          </div>
        </div>

        {/* 4-Card Charged Activities Grid */}
        <div className={styles.sectionHead}>
          <span className={styles.sectionEyebrow}>A La Carte Thrills</span>
          <h2 className={styles.sectionTitle}>Water Sports &amp; Adventure Rides</h2>
          <p className={styles.sectionSubtitle}>
            Take your getaway to the next level with our exciting range of motorized and paddle water sports, charged per person as follows:
          </p>
        </div>

        {/* Controls Bar: Swipe Hint + Active Dots */}
        <div className={styles.controlsBar}>
          <div className={styles.swipeHint}>
            <span>← Use arrows or swipe to spotlight a ride →</span>
          </div>

          <div className={styles.dotsGroup}>
            {activities.map((act, i) => (
              <button
                key={act.id}
                type="button"
                className={`${styles.dotBtn} ${activeCardIdx === i ? styles.activeDot : ''}`}
                onClick={() => jumpToActivityCard(i)}
                aria-label={`Jump to ${act.title}`}
                title={act.title}
              />
            ))}
          </div>
        </div>

        {/* 3-Card Circular Loop Stage with Left/Right Side Arrows */}
        <div
          className={styles.carouselWrapper}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className={`${styles.sideArrowBtn} ${styles.leftArrow}`}
            onClick={() => stepActivitiesCarousel(-1)}
            aria-label="Previous Water Activity"
            title="Previous Activity"
          >
            ‹
          </button>

          <div className={styles.cardsViewport}>
            <div className={styles.activitiesStage}>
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
                    className={`${styles.activityCard} ${slotClass}`}
                    data-offset={offset}
                    style={{ '--slot-offset': offset }}
                    onClick={() => !isCenter && isAdjacent && jumpToActivityCard(idx)}
                  >
                    <div className={styles.cardThumbWrap}>
                      <img src={act.imgUrl} alt={act.title} className={styles.cardThumbImg} />
                      <div className={styles.cardThumbGradient} />
                      <span className={styles.cardCatBadge}>{act.badge}</span>
                      <div className={styles.cardPriceBadge}>
                        {act.price === 0 ? (
                          <>
                            FREE
                            <span>with stay</span>
                          </>
                        ) : (
                          <>
                            ₹{act.price}
                            <span>/ head</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{act.title}</h3>
                      <span className={styles.cardTagline}>{act.tagline}</span>
                      <p className={styles.cardDesc}>{act.description}</p>
                      <div className={styles.cardSpecs}>
                        {act.specs.map((sp, spIdx) => (
                          <div key={spIdx} className={styles.specItem}>
                            <GoldIcon name="sparkle" size={13} style={{ color: 'var(--color-accent)' }} />
                            <span>{sp}</span>
                          </div>
                        ))}
                      </div>
                      <a
                        href={`https://wa.me/918792211806?text=${encodeURIComponent(act.whatsappText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardActionBtn}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Book {act.title} →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className={`${styles.sideArrowBtn} ${styles.rightArrow}`}
            onClick={() => stepActivitiesCarousel(1)}
            aria-label="Next Water Activity"
            title="Next Activity"
          >
            ›
          </button>
        </div>

        {/* Interactive Pricing & WhatsApp Group Calculator */}
        <div className={styles.calcSection} id="booking-calc">
          <div className={styles.calcGrid}>
            <div>
              <span className={styles.sectionEyebrow}>Instant Estimator</span>
              <h2 className={styles.calcOptionsTitle}>Select Your Water Adventures</h2>
              <p className={styles.calcSubtitle}>
                Choose the activities you want for your group and get an instant cost calculation with one-click WhatsApp booking.
              </p>

              <div className={styles.calcCheckboxList}>
                {calcOptions.map((opt) => (
                  <div
                    key={opt.key}
                    className={`${styles.calcItem} ${selectedItems[opt.key] ? styles.active : ''}`}
                    onClick={() => toggleCalcItem(opt.key)}
                  >
                    <div className={styles.calcItemLeft}>
                      <div className={styles.calcCustomCheck} />
                      <span className={styles.calcItemName}>{opt.name}</span>
                    </div>
                    <span className={styles.calcItemPrice}>{opt.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                <span style={{ fontSize: '0.92rem', color: '#fff', fontWeight: 600 }}>Number of Guests:</span>
                <div className={styles.personCounterWrap}>
                  <button type="button" className={styles.counterBtn} onClick={() => updateGuests(-1)}>
                    −
                  </button>
                  <span className={styles.personNum}>{guestCount}</span>
                  <button type="button" className={styles.counterBtn} onClick={() => updateGuests(1)}>
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Summary Box */}
            <div className={styles.calcSummaryCard}>
              <span className={styles.calcEstLabel}>Estimated Water Sports Total</span>
              <div className={styles.calcTotalFigure}>₹{grandTotal.toLocaleString('en-IN')}</div>
              <div className={styles.calcTotalNote}>
                For {guestCount} {guestCount === 1 ? 'guest' : 'guests'} • ₹{perHeadTotal} / guest
              </div>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappSendBtn}>
                <GoldIcon name="whatsapp" size={20} color="#05140b" />
                Confirm on WhatsApp
              </a>

              <div className={styles.calcDirectCall}>
                Prefer speaking directly? Call{' '}
                <a href={`tel:${resortData.contacts.office.phone}`}>{resortData.contacts.office.phoneDisplay}</a> /{' '}
                <a href={`tel:${resortData.contacts.manager.phone}`}>{resortData.contacts.manager.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Action Photo Gallery */}
        <section className={styles.gallerySection}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionEyebrow}>Real Moments</span>
            <h2 className={styles.sectionTitle}>Visual Chronicle of Watersports</h2>
            <p className={styles.sectionSubtitle}>
              Unfiltered photographs captured right on Sri Ramadevara Dam backwaters at Palaka Resorts.
            </p>
          </div>

          <div className={styles.galleryGrid}>
            {galleryPhotos.map((photo, i) => (
              <div
                key={i}
                className={styles.galleryItem}
                onClick={() => {
                  setLightboxImg(photo.url);
                  setLightboxCaption(photo.caption);
                }}
              >
                <img src={photo.url} alt={photo.caption} className={styles.galleryImg} loading="lazy" />
                <div className={styles.galleryOverlay}>
                  <span className={styles.galleryCaption}>{photo.caption}</span>
                  <span className={styles.galleryZoomIcon}>⤢</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Standards Section */}
        <div className={styles.safetySection}>
          <div className={styles.sectionHead} style={{ marginBottom: '20px' }}>
            <span className={styles.sectionEyebrow}>Safety Above All</span>
            <h2 className={styles.sectionTitle}>Resort Water Safety &amp; Guest Guidelines</h2>
            <p className={styles.sectionSubtitle}>
              We hold an uncompromised commitment to guest safety, adhering strictly to Karnataka inland watercraft standards.
            </p>
          </div>

          <div className={styles.safetyGrid}>
            <div className={styles.safetyCard}>
              <span className={styles.safetyIcon}>
                <GoldIcon name="id" size={28} />
              </span>
              <h3 className={styles.safetyCardTitle}>Mandatory Life Jackets</h3>
              <p className={styles.safetyCardDesc}>
                High-buoyancy certified life safety jackets are compulsory for every guest (adults and children) prior to boarding any craft.
              </p>
            </div>

            <div className={styles.safetyCard}>
              <span className={styles.safetyIcon}>
                <GoldIcon name="prohibited" size={28} />
              </span>
              <h3 className={styles.safetyCardTitle}>Zero Alcohol Policy</h3>
              <p className={styles.safetyCardDesc}>
                Strictly no water activities are entertained after consuming alcohol. Any guest found intoxicated will be refused entry for their own safety.
              </p>
            </div>

            <div className={styles.safetyCard}>
              <span className={styles.safetyIcon}>
                <GoldIcon name="weather" size={28} />
              </span>
              <h3 className={styles.safetyCardTitle}>Weather Conditions</h3>
              <p className={styles.safetyCardDesc}>
                All boating and sports operations are subject to reservoir currents, wind speeds, and weather conditions on the day.
              </p>
            </div>

            <div className={styles.safetyCard}>
              <span className={styles.safetyIcon}>
                <GoldIcon name="watersports" size={28} />
              </span>
              <h3 className={styles.safetyCardTitle}>Certified Water Crew</h3>
              <p className={styles.safetyCardDesc}>
                All speed boats and cruise boats are driven exclusively by trained, licensed boat captains equipped with rescue rings.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className={styles.lightboxModal} onClick={() => setLightboxImg(null)}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.lightboxClose} onClick={() => setLightboxImg(null)}>
              &times;
            </button>
            <img src={lightboxImg} alt="Enlarged Water Sports Photo" className={styles.lightboxImg} />
            <div className={styles.lightboxCaption}>{lightboxCaption}</div>
          </div>
        </div>
      )}
    </div>
  );
}
