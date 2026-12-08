import { useEffect, useRef } from 'react';
import { gsap } from '../../utils/gsapConfig';

export function InteractiveLedgerGraphic() {
  const stageRef = useRef(null);
  const noteTopRef = useRef(null);
  const noteBottomRef = useRef(null);
  const arrowTopRef = useRef(null);
  const arrowTopHeadRef = useRef(null);
  const arrowBottomRef = useRef(null);
  const arrowBottomHeadRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const topPath = arrowTopRef.current;
      const bottomPath = arrowBottomRef.current;
      if (!topPath || !bottomPath) return;

      const topLen = topPath.getTotalLength();
      const bottomLen = bottomPath.getTotalLength();

      const resetAll = () => {
        gsap.set([noteTopRef.current, noteBottomRef.current], {
          scale: 0,
          opacity: 0,
          transformOrigin: 'center center',
        });
        gsap.set(topPath, {
          strokeDasharray: topLen,
          strokeDashoffset: topLen,
          opacity: 1,
        });
        gsap.set(bottomPath, {
          strokeDasharray: bottomLen,
          strokeDashoffset: bottomLen,
          opacity: 1,
        });
        gsap.set([arrowTopHeadRef.current, arrowBottomHeadRef.current], {
          scale: 0,
          opacity: 0,
          transformOrigin: 'center center',
        });
      };

      resetAll();

      // Subtle continuous floating motion on the stage
      gsap.to('.exchange-float-group', {
        y: -8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });

      tl.to(noteTopRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.48,
        ease: 'back.out(1.7)',
      })
        .to(
          topPath,
          {
            strokeDashoffset: 0,
            duration: 0.55,
            ease: 'power2.inOut',
          },
          '-=0.12'
        )
        .to(
          arrowTopHeadRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.22,
            ease: 'back.out(2)',
          },
          '-=0.12'
        )
        .to(
          noteBottomRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: 'back.out(1.7)',
          },
          '-=0.1'
        )
        .to(
          bottomPath,
          {
            strokeDashoffset: 0,
            duration: 0.55,
            ease: 'power2.inOut',
          },
          '-=0.12'
        )
        .to(
          arrowBottomHeadRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.22,
            ease: 'back.out(2)',
          },
          '-=0.12'
        )
        .to({}, { duration: 1.25 })
        .to(
          [
            noteTopRef.current,
            arrowTopHeadRef.current,
            noteBottomRef.current,
            arrowBottomHeadRef.current,
          ],
          {
            scale: 0,
            opacity: 0,
            duration: 0.32,
            stagger: 0.06,
            ease: 'power2.in',
          }
        )
        .to(
          [topPath, bottomPath],
          {
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
          },
          '<'
        )
        .call(resetAll);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-exchange-stage" aria-label="Animated multi-currency ledger transfer">
      <div className="exchange-glow exchange-glow-blue" aria-hidden="true" />
      <div className="exchange-glow exchange-glow-pink" aria-hidden="true" />

      <svg
        viewBox="0 0 440 360"
        className="hero-exchange-svg"
        role="img"
        aria-label="Animated currency exchange between accounts"
      >
        <defs>
          <linearGradient id="noteBlueFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eff8ff" />
            <stop offset="100%" stopColor="#e0e7ff" />
          </linearGradient>
          <linearGradient id="notePinkFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fdf2f8" />
            <stop offset="100%" stopColor="#ede9fe" />
          </linearGradient>
          <linearGradient id="noteBlueStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="notePinkStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="arrowBluePink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="arrowPinkBlue" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="noteShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#4f46e5" floodOpacity="0.14" />
          </filter>
        </defs>

        <g className="exchange-float-group">
          {/* Top-Left Currency Note ($) */}
          <g ref={noteTopRef} filter="url(#noteShadow)">
            <rect
              x="42"
              y="44"
              width="200"
              height="124"
              rx="16"
              fill="url(#noteBlueFill)"
              stroke="url(#noteBlueStroke)"
              strokeWidth="4.5"
            />
            <path
              d="M 64 57 H 220 A 10 10 0 0 0 230 67 V 145 A 10 10 0 0 0 220 155 H 64 A 10 10 0 0 0 54 145 V 67 A 10 10 0 0 0 64 57 Z"
              fill="none"
              stroke="url(#noteBlueStroke)"
              strokeWidth="2.6"
              strokeOpacity="0.7"
            />
            <circle cx="80" cy="106" r="7.5" fill="none" stroke="url(#noteBlueStroke)" strokeWidth="2.8" />
            <circle cx="204" cy="106" r="7.5" fill="none" stroke="url(#noteBlueStroke)" strokeWidth="2.8" />
            <circle cx="142" cy="106" r="28" fill="#ffffff" stroke="url(#noteBlueStroke)" strokeWidth="3.5" />
            <text
              x="142"
              y="116"
              textAnchor="middle"
              fontSize="30"
              fontWeight="700"
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              fill="#2563eb"
            >
              $
            </text>
          </g>

          {/* Top-Right Curly Loop Arrow */}
          <g>
            <path
              ref={arrowTopRef}
              d="M 272 86 C 324 86, 338 124, 306 128 C 282 130, 280 104, 306 106 C 336 108, 344 148, 316 174"
              fill="none"
              stroke="url(#arrowBluePink)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              ref={arrowTopHeadRef}
              d="M 309 161 L 315 176 L 329 170"
              fill="none"
              stroke="#ec4899"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Bottom-Right Currency Note (€) */}
          <g ref={noteBottomRef} filter="url(#noteShadow)">
            <rect
              x="198"
              y="192"
              width="200"
              height="124"
              rx="16"
              fill="url(#notePinkFill)"
              stroke="url(#notePinkStroke)"
              strokeWidth="4.5"
            />
            <path
              d="M 220 205 H 376 A 10 10 0 0 0 386 215 V 293 A 10 10 0 0 0 376 303 H 220 A 10 10 0 0 0 210 293 V 215 A 10 10 0 0 0 220 205 Z"
              fill="none"
              stroke="url(#notePinkStroke)"
              strokeWidth="2.6"
              strokeOpacity="0.7"
            />
            <circle cx="236" cy="254" r="7.5" fill="none" stroke="url(#notePinkStroke)" strokeWidth="2.8" />
            <circle cx="360" cy="254" r="7.5" fill="none" stroke="url(#notePinkStroke)" strokeWidth="2.8" />
            <circle cx="298" cy="254" r="28" fill="#ffffff" stroke="url(#notePinkStroke)" strokeWidth="3.5" />
            <text
              x="297"
              y="264"
              textAnchor="middle"
              fontSize="29"
              fontWeight="700"
              fontFamily="'Plus Jakarta Sans', Inter, sans-serif"
              fill="#db2777"
            >
              €
            </text>
          </g>

          {/* Bottom-Left Curly Loop Arrow */}
          <g>
            <path
              ref={arrowBottomRef}
              d="M 168 274 C 116 274, 102 236, 134 232 C 158 230, 160 256, 134 254 C 104 252, 96 212, 124 186"
              fill="none"
              stroke="url(#arrowPinkBlue)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              ref={arrowBottomHeadRef}
              d="M 111 190 L 125 184 L 131 199"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
