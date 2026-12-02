import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resortData } from '../../data/resort';
import { getHeroPhoto } from '../../utils/photos';
import { scrollToSection } from '../../utils/scrollToSection';
import styles from './Hero.module.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const textContainerRef = useRef(null);
  const wordsRef = useRef([]);

  const heroPhotoUrl = getHeroPhoto();

  // Split headline into individual words for staggered reveal
  const headlineWords = resortData.tagline.split(' ');

  useGSAP(
    () => {
      // Word-by-word entrance reveal
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        wordsRef.current,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
        }
      );

      tl.fromTo(
        `.${styles.subTagline}`,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9 },
        '-=0.5'
      );

      tl.fromTo(
        `.${styles.btnGroup}`,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      );

      tl.fromTo(
        `.${styles.scrollIndicator}`,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        '-=0.4'
      );

      // On scroll: text moves up and fades while the image scales down slightly and parallaxes
      gsap.to(textContainerRef.current, {
        y: -120,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(imageRef.current, {
        scale: 1.05,
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className={styles.heroSection} aria-label="Hero Section">
      {/* Background Media with Parallax & Slow Ambient Zoom */}
      <div className={styles.imageWrapper}>
        <img
          ref={imageRef}
          src={heroPhotoUrl}
          alt="Palaka Resorts Aerial View"
          className={styles.heroImage}
          loading="eager"
        />
        <div className={styles.overlay} />
      </div>

      {/* Hero Content */}
      <div className={`container ${styles.contentWrapper}`} ref={textContainerRef}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Holenarasipura • Near Hassan</span>
        </div>

        <h1 className={styles.headline}>
          {headlineWords.map((word, i) => (
            <span key={i} className={styles.wordWrapper}>
              <span
                ref={(el) => (wordsRef.current[i] = el)}
                className={`${styles.word} ${word.toLowerCase().includes('escapes') || word.toLowerCase().includes('luxury') ? styles.accentWord : ''}`}
              >
                {word}&nbsp;
              </span>
            </span>
          ))}
        </h1>

        <p className={styles.subTagline}>{resortData.subTagline}</p>

        <div className={styles.btnGroup}>
          <a
            href="#packages"
            className={styles.primaryBtn}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#packages');
            }}
          >
            Book Your Stay
          </a>
          <a
            href="#about"
            className={styles.secondaryBtn}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#about');
            }}
          >
            Explore The Sanctuary
          </a>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <a
        href="#about"
        className={styles.scrollIndicator}
        aria-label="Scroll down to About section"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('#about');
        }}
      >
        <span className={styles.scrollText}>Discover</span>
        <div className={styles.scrollWheel}>
          <span className={styles.scrollDot} />
        </div>
      </a>
    </section>
  );
}

