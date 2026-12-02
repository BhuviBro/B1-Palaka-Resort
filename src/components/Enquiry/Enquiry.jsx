import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import GoldIcon from '../common/GoldIcon';
import styles from './Enquiry.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Enquiry() {
  const sectionRef = useRef(null);

  // Form State
  const [name, setName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState('2 Guests');

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          end: 'top 15%',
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
          y: 48,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
        },
        '-=0.1'
      );
    },
    { scope: sectionRef }
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const formattedName = name.trim() || 'Guest';
    const formattedDate = checkIn ? checkIn : 'Flexible date';

    const message = `Hi Palaka Resorts! I would like to book the Overnight Stay Package (₹2,500 + GST per head).
• Name: ${formattedName}
• Check-in Date: ${formattedDate}
• Party Size: ${guests}
Please share availability and room options!`;

    const whatsappUrl = `https://wa.me/${resortData.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={sectionRef} id="enquiry" className={styles.enquirySection} aria-label="Reservation Enquiry">
      <div className={`container ${styles.container}`}>
        {/* Centered Section Header */}
        <div className={styles.header}>
          <div className={styles.eyebrowWrapper}>
            <span className={styles.goldLine} />
            <span className={styles.eyebrow}>{resortData.enquiry.eyebrow}</span>
            <span className={styles.goldLine} />
          </div>
          <h2 className={styles.title}>{resortData.enquiry.title}</h2>
          <p className={styles.subtitle}>{resortData.enquiry.subtitle}</p>
        </div>

        <div className={styles.card}>
          <form onSubmit={handleSubmit} className={styles.formCol}>
            <div className={styles.inputGroup}>
              <label htmlFor="enquiry-name" className={styles.label}>
                Your Name
              </label>
              <input
                id="enquiry-name"
                type="text"
                placeholder="e.g. Rohith Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="enquiry-date" className={styles.label}>
                Check-in Date
              </label>
              <input
                id="enquiry-date"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="enquiry-guests" className={styles.label}>
                Guests
              </label>
              <select
                id="enquiry-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={styles.select}
              >
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests">2 Guests</option>
                <option value="3-4 Guests">3 - 4 Guests</option>
                <option value="5-8 Guests (Family)">5 - 8 Guests (Family)</option>
                <option value="Group / Corporate (8+)">Group / Corporate (8+)</option>
              </select>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <span>Check Rates on WhatsApp</span>
              <span className={styles.btnIcon}><GoldIcon name="whatsapp" size={17} /></span>
            </button>
          </form>

          {/* Direct Phone & Contact Person Callout */}
          <div className={styles.directContactRow}>
            <div className={styles.directItem}>
              <span className={styles.directLabel}>Office Reservations:</span>
              <a href={`tel:${resortData.contacts.office.phone}`} className={styles.directPhoneLink}>
                <GoldIcon name="phone" size={14} style={{ marginRight: '5px' }} />
                {resortData.contacts.office.phoneDisplay}
              </a>
            </div>
            <div className={styles.directDivider}>•</div>
            <div className={styles.directItem}>
              <span className={styles.directLabel}>Contact Person:</span>
              <a href={`tel:${resortData.contacts.manager.phone}`} className={styles.directPhoneLink}>
                <GoldIcon name="phone" size={14} style={{ marginRight: '5px' }} />
                {resortData.contacts.manager.name} ({resortData.contacts.manager.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

