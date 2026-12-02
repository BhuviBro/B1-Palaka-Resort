import { useState, useEffect } from 'react';
import palakaLogo from '../../assets/palaka-logo.svg';
import { resortData } from '../../data/resort';
import { scrollToSection } from '../../utils/scrollToSection';
import GoldIcon from '../common/GoldIcon';
import styles from './Navbar.module.css';

export default function Navbar({ onReplayIntro, currentRoute = 'home', onNavigateToHome, onNavigateToWaterActivities }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  const toggleMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    closeMenu();

    if (currentRoute === 'water-activities') {
      if (href === '#water-activities') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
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
    <header className={`${styles.header} ${scrolled || currentRoute === 'water-activities' ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        {/* Brand Logo & Name */}
        <a
          href="#"
          className={styles.brand}
          onClick={(e) => handleLinkClick(e, '#top')}
        >
          <img src={palakaLogo} alt={resortData.name} className={styles.logo} />
          <div className={styles.brandText}>
            <span className={styles.brandName}>{resortData.name}</span>
            <span className={styles.brandLocation}>Hassan, Karnataka</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className={styles.desktopNav} aria-label="Main Navigation">
          {resortData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.navLink}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Book Now Button & Mobile Hamburger */}
        <div className={styles.actions}>
          {currentRoute === 'water-activities' && (
            <button
              type="button"
              className={styles.homeReturnBtn}
              onClick={onNavigateToHome}
              aria-label="Return to Resort Homepage"
            >
              ← Resort Home
            </button>
          )}

          <a
            href={currentRoute === 'water-activities' ? '#booking-calc' : '#packages'}
            className={styles.bookBtn}
            onClick={(e) => handleLinkClick(e, currentRoute === 'water-activities' ? '#booking-calc' : '#packages')}
          >
            {currentRoute === 'water-activities' ? 'Book Rides' : 'Book Now'}
          </a>

          {/* Hamburger Button (Mobile) */}
          <button
            type="button"
            className={`${styles.hamburger} ${mobileMenuOpen ? styles.active : ''}`}
            onClick={toggleMenu}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Drawer */}
      <div
        className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.open : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className={styles.mobileDrawerInner}>
          <nav className={styles.mobileNav}>
            {resortData.navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={(e) => handleLinkClick(e, link.href)}
                style={{ animationDelay: `${0.1 + idx * 0.06}s` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.mobileDrawerFooter}>
            {currentRoute === 'water-activities' && (
              <button
                type="button"
                className={styles.mobileHomeReturnBtn}
                onClick={() => {
                  closeMenu();
                  if (onNavigateToHome) onNavigateToHome();
                }}
              >
                <span>← Return to Resort Homepage</span>
              </button>
            )}

            {onReplayIntro && (
              <button
                type="button"
                className={styles.mobileReplayBtn}
                onClick={() => {
                  closeMenu();
                  onReplayIntro();
                }}
              >
                <span>↺ Replay Video Intro</span>
              </button>
            )}

            <a
              href="#packages"
              className={styles.mobileBookBtn}
              onClick={(e) => handleLinkClick(e, '#packages')}
            >
              Book Your Stay
            </a>
            <div className={styles.mobileContactInfo}>
              <p>{resortData.address}</p>
              <a href={`tel:${resortData.phone}`} className={styles.mobilePhoneLink}>
                <GoldIcon name="phone" size={14} style={{ marginRight: '6px' }} />
                {resortData.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop overlay */}
      {mobileMenuOpen && <div className={styles.backdrop} onClick={closeMenu} />}
    </header>
  );
}

