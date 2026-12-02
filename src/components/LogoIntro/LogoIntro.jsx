import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import palakaLogo from '../../assets/palaka-logo.svg';
import styles from './LogoIntro.module.css';

gsap.registerPlugin(useGSAP);

/**
 * Region Configuration (% of logo width / height)
 * Adjusted to match Palaka royal crest geometry
 */
export const REGION_CONFIG = {
  crown: {
    top: 0,
    bottom: 28,
    left: 28,
    right: 72,
  },
  letterP: {
    top: 32,
    bottom: 68,
    left: 33,
    right: 67,
  },
  palakaText: {
    top: 70,
    bottom: 100,
    left: 0,
    right: 100,
  },
  wreath: {
    top: 0,
    bottom: 74,
    left: 0,
    right: 100,
  },
};

export default function LogoIntro({ onComplete }) {
  const containerRef = useRef(null);
  const wreathLeftRef = useRef(null);
  const wreathRightRef = useRef(null);
  const crownRef = useRef(null);
  const pRef = useRef(null);
  const textRef = useRef(null);
  const shimmerRef = useRef(null);
  const haloRef = useRef(null);

  const [active, setActive] = useState(true);

  useGSAP(
    () => {
      // Respect prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        onComplete?.();
        setActive(false);
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
              setActive(false);
              onComplete?.();
            },
          });
        },
      });

      // Initial state setup
      gsap.set(containerRef.current, { opacity: 1 });
      gsap.set([wreathLeftRef.current, wreathRightRef.current], {
        opacity: 1,
      });
      gsap.set(crownRef.current, { opacity: 0, scale: 0.85, transformOrigin: '50% 15%' });
      gsap.set(pRef.current, { opacity: 0, scale: 0.75, transformOrigin: '50% 50%' });
      gsap.set(textRef.current, { opacity: 1 });
      gsap.set(shimmerRef.current, { xPercent: -150, opacity: 0 });
      gsap.set(haloRef.current, { opacity: 0, scale: 0.8 });

      // 1. WREATH: vines growing upward along both sides from bottom center to top
      // Left side grows upward
      tl.fromTo(
        wreathLeftRef.current,
        {
          clipPath: 'polygon(0% 74%, 50% 74%, 50% 74%, 0% 74%)',
        },
        {
          clipPath: 'polygon(0% 0%, 50% 0%, 50% 74%, 0% 74%)',
          duration: 2.0,
          ease: 'power2.inOut',
        },
        'wreath'
      );

      // Right side grows upward in sync
      tl.fromTo(
        wreathRightRef.current,
        {
          clipPath: 'polygon(50% 74%, 100% 74%, 100% 74%, 50% 74%)',
        },
        {
          clipPath: 'polygon(50% 0%, 100% 0%, 100% 74%, 50% 74%)',
          duration: 2.0,
          ease: 'power2.inOut',
        },
        'wreath'
      );

      // Ambient halo starts warming up
      tl.to(
        haloRef.current,
        {
          opacity: 0.5,
          scale: 1,
          duration: 1.5,
          ease: 'power1.out',
        },
        'wreath+=0.5'
      );

      // 2. CROWN: fade + slight scale in after wreath reaches the top
      tl.to(
        crownRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: 'back.out(1.4)',
        },
        '-=0.3'
      );

      // 3. LETTER P: center letter region fade + scale in with soft glow
      tl.to(
        pRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
          filter: 'drop-shadow(0 0 16px rgba(201, 169, 106, 0.85)) drop-shadow(0 0 28px rgba(255, 255, 255, 0.4))',
        },
        '-=0.4'
      );

      // 4. PALAKA TEXT: bottom text and flourish region reveal from left to right
      tl.fromTo(
        textRef.current,
        {
          clipPath: 'polygon(0% 70%, 0% 70%, 0% 100%, 0% 100%)',
        },
        {
          clipPath: 'polygon(0% 70%, 100% 70%, 100% 100%, 0% 100%)',
          duration: 1.1,
          ease: 'power3.inOut',
        },
        '-=0.3'
      );

      // Soft pulse beat
      tl.to(
        haloRef.current,
        {
          opacity: 0.85,
          scale: 1.15,
          duration: 0.4,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
        '+=0.1'
      );

      // 5. GOLD SHIMMER: one sweep of gold gradient highlight across the whole logo
      tl.set(shimmerRef.current, { opacity: 1 });
      tl.fromTo(
        shimmerRef.current,
        { xPercent: -150 },
        {
          xPercent: 150,
          duration: 1.2,
          ease: 'power2.inOut',
        }
      );
      tl.to(shimmerRef.current, { opacity: 0, duration: 0.2 }, '-=0.2');

      // Hold complete logo for a regal beat before exiting
      tl.to({}, { duration: 0.6 });
    },
    { scope: containerRef }
  );

  const handleSkip = () => {
    gsap.killTweensOf(containerRef.current);
    setActive(false);
    onComplete?.();
  };

  if (!active) return null;

  return (
    <aside
      ref={containerRef}
      className={styles.overlay}
      aria-label="Palaka Resorts Logo Reveal"
      role="dialog"
      aria-modal="true"
    >
      <div className={styles.stage}>
        {/* Ambient radial glow */}
        <div ref={haloRef} className={styles.ambientHalo} />

        {/* 1a. WREATH LEFT LAYER */}
        <div ref={wreathLeftRef} className={`${styles.layer} ${styles.layerWreathLeft}`}>
          <img src={palakaLogo} alt="" className={styles.logoImg} />
        </div>

        {/* 1b. WREATH RIGHT LAYER */}
        <div ref={wreathRightRef} className={`${styles.layer} ${styles.layerWreathRight}`}>
          <img src={palakaLogo} alt="" className={styles.logoImg} />
        </div>

        {/* 2. CROWN LAYER */}
        <div ref={crownRef} className={`${styles.layer} ${styles.layerCrown}`}>
          <img src={palakaLogo} alt="" className={styles.logoImg} />
        </div>

        {/* 3. LETTER P LAYER */}
        <div ref={pRef} className={`${styles.layer} ${styles.layerP}`}>
          <img src={palakaLogo} alt="" className={styles.logoImg} />
        </div>

        {/* 4. PALAKA TEXT & FLOURISH LAYER */}
        <div ref={textRef} className={`${styles.layer} ${styles.layerText}`}>
          <img src={palakaLogo} alt="Palaka Resorts Royal Crest" className={styles.logoImg} />
        </div>

        {/* 5. GOLD SHIMMER SWEEP OVERLAY */}
        <div className={styles.shimmerContainer}>
          <div ref={shimmerRef} className={styles.shimmerBeam} />
        </div>
      </div>

      {/* Skip Button for immediate testing */}
      <button
        type="button"
        onClick={handleSkip}
        className={styles.skipBtn}
        aria-label="Skip intro animation"
      >
        Skip Intro
      </button>
    </aside>
  );
}

