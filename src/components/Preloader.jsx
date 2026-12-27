import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SacredCross } from './Ornaments.jsx';

const MAX_AUTO_OPEN_MS = 8000;

export function Preloader({ isVisible, onEnter }) {
  const [progress, setProgress] = useState(12);
  const [assetsReady, setAssetsReady] = useState(false);

  useEffect(() => {
    if (!isVisible) return undefined;

    let cancelled = false;
    const startTime = Date.now();

    // Smooth visual progression up to 92% while assets load, then 100%
    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress((prev) => {
        if (assetsReady) return 100;
        const target = Math.min(92, Math.round(14 + (elapsed / 2600) * 78));
        return Math.max(prev, target);
      });
    }, 90);

    // Preload key visual assets + document fonts
    const preloadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
      });

    const fontsPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.all([
      preloadImage('/media/photo-a.jpg'),
      preloadImage('/media/photo-b.jpg'),
      fontsPromise,
    ]).then(() => {
      if (cancelled) return;
      setAssetsReady(true);
      setProgress(100);
    });

    // Guaranteed automatic reveal after at most 8 seconds
    const maxTimeout = window.setTimeout(() => {
      if (!cancelled) {
        onEnter({ fromUserGesture: false });
      }
    }, MAX_AUTO_OPEN_MS);

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
      window.clearTimeout(maxTimeout);
    };
  }, [isVisible, assetsReady, onEnter]);

  // Once assets are ready, give a brief dignified beat (~1.4s) then open automatically
  // while still letting the visitor click the button at any moment.
  useEffect(() => {
    if (!isVisible || !assetsReady) return undefined;
    const readyAutoOpen = window.setTimeout(() => {
      onEnter({ fromUserGesture: false });
    }, 1800);
    return () => window.clearTimeout(readyAutoOpen);
  }, [isVisible, assetsReady, onEnter]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader"
          role="dialog"
          aria-modal="true"
          aria-label="Écran d’accueil de l’invitation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="preloader__glow" aria-hidden="true" />

          <motion.div
            className="preloader__card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="preloader__emblem" aria-hidden="true">
              <svg className="preloader__halo" viewBox="0 0 140 140" fill="none">
                <circle
                  cx="70"
                  cy="70"
                  r="58"
                  stroke="#D4AF37"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="48"
                  stroke="#F3DC8C"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />
                {/* Four cardinal floral petals */}
                <path
                  d="M70 6C73 12 73 16 70 20C67 16 67 12 70 6Z"
                  fill="#F3DC8C"
                  fillOpacity="0.65"
                />
                <path
                  d="M70 134C73 128 73 124 70 120C67 124 67 128 70 134Z"
                  fill="#F3DC8C"
                  fillOpacity="0.65"
                />
                <path
                  d="M6 70C12 73 16 73 20 70C16 67 12 67 6 70Z"
                  fill="#F3DC8C"
                  fillOpacity="0.65"
                />
                <path
                  d="M134 70C128 73 124 73 120 70C124 67 128 67 134 70Z"
                  fill="#F3DC8C"
                  fillOpacity="0.65"
                />
              </svg>
              <SacredCross size={52} className="preloader__cross" />
            </div>

            <p className="preloader__script">In Memoriam</p>
            <p className="preloader__title">Messe d&apos;action de grâce</p>
            <p className="preloader__name">Pépé Élie Tohouèdé HOUESSOU</p>

            <div
              className="preloader__progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Chargement de l’invitation"
            >
              <div
                className="preloader__progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <button
              type="button"
              className="btn-gold preloader__cta"
              onClick={() => onEnter({ fromUserGesture: true })}
            >
              Découvrir l’invitation
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
