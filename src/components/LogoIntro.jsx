import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import palakaLogoCrop from '../assets/palaka-video-logo-crop.png';
import palakaLogoCrop2x from '../assets/palaka-video-logo-crop@2x.png';
import './LogoIntro.css';

gsap.registerPlugin(useGSAP);

export default function LogoIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const logoWrapperRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const seamLineRef = useRef(null);

  // States: 'playing' | 'ready-to-split' | 'done'
  const [phase, setPhase] = useState('playing');
  const [replayKey, setReplayKey] = useState(0);

  // Attempt silent autoplay
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Autoplay prevented by browser:', err);
        });
      }
    }
  }, [replayKey]);

  // When video reaches end naturally
  const handleVideoEnded = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPhase('ready-to-split');
  };

  // Skip directly to split door
  const handleSkip = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPhase('ready-to-split');
  };

  // Replay from start
  const handleReplay = (e) => {
    e?.stopPropagation();
    setPhase('playing');
    setReplayKey((k) => k + 1);
  };

  // GSAP Split Transition when ready-to-split
  useGSAP(
    () => {
      if (phase !== 'ready-to-split') return;

      const tl = gsap.timeline({
        onComplete: () => {
          setPhase('done');
          onComplete?.();
        },
      });

      // 1. Seamless Cross-fade: video to matching-size logo
      tl.to(videoWrapperRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.inOut',
      });

      tl.to(
        logoWrapperRef.current,
        {
          opacity: 1,
          duration: 0.25,
          ease: 'power2.out',
        },
        '<0.02'
      );

      // Brief beat so the user absorbs the crest
      tl.to({}, { duration: 0.25 });

      // Seam line flashes ONLY outside the logo (left and right segments)
      // Never behind or across the logo!
      tl.fromTo(
        seamLineRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power2.inOut' }
      );
      tl.fromTo(
        '.seam-left',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.35, ease: 'power3.out' },
        '<'
      );
      tl.fromTo(
        '.seam-right',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.35, ease: 'power3.out' },
        '<'
      );

      // 2. The Split:
      // Page splits across the horizontal center of the logo.
      // - Top half moves UP (carrying the WHOLE logo attached to it)
      // - Bottom half moves DOWN
      tl.to(
        seamLineRef.current,
        {
          opacity: 0,
          duration: 0.2,
        },
        'split'
      );

      // Top Half Door: moves UP, pushes back slightly in 3D perspective
      tl.to(
        topHalfRef.current,
        {
          yPercent: -105,
          z: -90,
          rotateX: 3.5,
          duration: 1.4,
          ease: 'power3.inOut',
        },
        'split'
      );

      // Bottom Half Door: moves DOWN, pushes back slightly in 3D perspective
      tl.to(
        bottomHalfRef.current,
        {
          yPercent: 105,
          z: -90,
          rotateX: -3.5,
          duration: 1.4,
          ease: 'power3.inOut',
        },
        'split'
      );

      // Subtle royal glow on the crest as the gates part
      tl.to(
        logoWrapperRef.current,
        {
          filter:
            'drop-shadow(0 0 25px rgba(223, 206, 170, 0.85)) drop-shadow(0 0 45px rgba(218, 165, 32, 0.5))',
          duration: 0.8,
          ease: 'power2.out',
        },
        'split'
      );
    },
    { scope: overlayRef, dependencies: [phase] }
  );

  if (phase === 'done') return null;

  return (
    <aside
      ref={overlayRef}
      className="split-intro-overlay"
      aria-label="Palaka Resort Video & Split Intro"
      role="complementary"
    >
      {/* 3D Perspective Stage */}
      <div className="split-stage">
        {/* ======================================================== */}
        {/* TOP HALF DOOR (spans Y: 0% to 50%) */}
        {/* The WHOLE logo is mounted to the bottom of this half! */}
        {/* ======================================================== */}
        <div ref={topHalfRef} className="curtain-half curtain-top">
          <div className="curtain-panel top-panel-bg" />

          {/* Golden Seam Line: ONLY visible on left and right outside the logo */}
          <div ref={seamLineRef} className="equator-seam-wrapper">
            <div className="seam-line-segment seam-left" />
            <div className="seam-line-segment seam-right" />
          </div>

          {/* THE WHOLE LOGO: Attached to top half, centered on the horizontal split */}
          {/* Exactly matches video logo dimensions and position 1:1 */}
          <div ref={logoWrapperRef} className="curtain-logo-crest">
            <img
              src={palakaLogoCrop}
              srcSet={`${palakaLogoCrop} 1x, ${palakaLogoCrop2x} 2x`}
              alt="Palaka Royal Crest"
              className="crest-logo-img"
            />
          </div>
        </div>

        {/* ======================================================== */}
        {/* BOTTOM HALF DOOR (spans Y: 50% to 100%) */}
        {/* Moves down when the split initiates */}
        {/* ======================================================== */}
        <div ref={bottomHalfRef} className="curtain-half curtain-bottom">
          <div className="curtain-panel bottom-panel-bg" />
        </div>

        {/* ======================================================== */}
        {/* VIDEO CONTAINER (Silent Autoplay with New Video) */}
        {/* ======================================================== */}
        <div
          ref={videoWrapperRef}
          className={`video-layer ${phase === 'ready-to-split' ? 'fading' : ''}`}
        >
          <div className="video-inner-container">
            <video
              ref={videoRef}
              src="/logo-intro.mp4"
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={handleVideoEnded}
              className="intro-video-element"
            />
          </div>
        </div>
      </div>

      {/* Floating Controls for Testing (Skip & Replay) */}
      <div className="intro-test-controls">
        <button
          type="button"
          onClick={handleReplay}
          className="test-ctrl-btn"
          title="Replay intro video"
        >
          <svg
            width="14"
            height="14"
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
          Replay
        </button>

        {phase === 'playing' && (
          <button
            type="button"
            onClick={handleSkip}
            className="test-ctrl-btn skip"
            title="Skip directly to the split curtain transition"
          >
            Skip to Split Door
          </button>
        )}
      </div>
    </aside>
  );
}
