import palakaLogo from '../../assets/palaka-logo.svg';
import { resortData } from '../../data/resort';
import { scrollToSection } from '../../utils/scrollToSection';
import GoldIcon from '../common/GoldIcon';
import styles from './Footer.module.css';

export default function Footer({ onReplayIntro, currentRoute = 'home', onNavigateToHome }) {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    if (currentRoute === 'water-activities') {
      if (onNavigateToHome) {
        onNavigateToHome();
        setTimeout(() => {
          scrollToSection(href);
        }, 100);
      }
    } else {
      scrollToSection(href);
    }
  };

  return (
    <footer className={styles.footer} aria-label="Palaka Resorts Footer">
      <div className={`container ${styles.footerGrid}`}>
        {/* Column 1: Brand & Philosophy */}
        <div className={styles.brandCol}>
          <div className={styles.brandHeader}>
            <img src={palakaLogo} alt={resortData.name} className={styles.logo} />
            <div className={styles.brandText}>
              <span className={styles.brandName}>{resortData.name}</span>
              <span className={styles.brandTagline}>{resortData.tagline}</span>
            </div>
          </div>

          <p className={styles.brandDesc}>
            Nestled on the serene backwaters of Sri Ramadevara Dam, offering curated water adventures, tranquil cottages, swimming pool relaxation, and all-inclusive regional dining.
          </p>
          <p className={styles.teamMotto}>
            <GoldIcon name="sparkle" size={13} style={{ marginRight: '6px' }} />
            <em>{resortData.teamMotto}</em>
          </p>

          {/* Social Links */}
          <div className={styles.socialRow}>
            <a
              href={resortData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Instagram profile"
            >
              <GoldIcon name="instagram" size={15} style={{ marginRight: '7px' }} />
              Instagram @{resortData.instagram}
            </a>
            <a
              href={resortData.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Official Website"
            >
              <GoldIcon name="globe" size={15} style={{ marginRight: '7px' }} />
              {resortData.website}
            </a>
          </div>
        </div>

        {/* Column 2: Navigation & Quick Links */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Sanctuary Navigation</h4>
          <ul className={styles.linkList}>
            {resortData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={styles.footerLink}
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Direct Call */}
        <div className={styles.contactCol}>
          <h4 className={styles.colTitle}>Direct Contact</h4>
          <div className={styles.contactDetails}>
            <p className={styles.addressText}>
              <GoldIcon name="location" size={14} style={{ marginRight: '6px' }} />
              {resortData.address}
            </p>
            <div className={styles.phoneBlock}>
              <span className={styles.phoneLabel}>Resort Office</span>
              <a href={`tel:${resortData.contacts.office.phone}`} className={styles.phoneLink}>
                <GoldIcon name="phone" size={14} style={{ marginRight: '6px' }} />
                {resortData.contacts.office.phoneDisplay}
              </a>
            </div>
            <div className={styles.phoneBlock}>
              <span className={styles.phoneLabel}>Contact Person: {resortData.contacts.manager.name}</span>
              <a href={`tel:${resortData.contacts.manager.phone}`} className={styles.phoneLink}>
                <GoldIcon name="phone" size={14} style={{ marginRight: '6px' }} />
                {resortData.contacts.manager.phoneDisplay}
              </a>
            </div>
            <div className={styles.contactBtnsRow}>
              <a
                href={`https://wa.me/${resortData.contacts.office.whatsapp}?text=Hi%20Palaka%20Resorts!%20I%20have%20an%20enquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappPill}
              >
                Chat on WhatsApp
              </a>
              <a
                href={resortData.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapsPill}
              >
                Google Maps ↗
              </a>
            </div>
          </div>
        </div>

        {/* Column 4: Embedded Google Map */}
        <div className={styles.mapCol}>
          <h4 className={styles.colTitle}>Location Map</h4>
          <div className={styles.mapWrapper}>
            <iframe
              src={resortData.googleMapsEmbed}
              title="Palaka Resorts Location Map"
              width="100%"
              height="180"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapFrame}
            />
          </div>
          <span className={styles.mapNote}>Near Hassan • 3.5 hrs from Bengaluru</span>
        </div>
      </div>

      {/* Sub-footer Bar */}
      <div className={styles.subFooter}>
        <div className={`container ${styles.subFooterContainer}`}>
          <div className={styles.legalInfo}>
            <span>{resortData.footer.copyright}</span>
            <span className={styles.demoByline}>{resortData.footer.byline}</span>
          </div>

          {/* Replay Intro Link for Testing */}
          <button
            type="button"
            onClick={onReplayIntro}
            className={styles.replayBtn}
            title="Replay the custom GSAP 4-layer logo intro animation"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="1 4 1 10 7 10"></polyline>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
            </svg>
            <span>{resortData.footer.replayText}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

