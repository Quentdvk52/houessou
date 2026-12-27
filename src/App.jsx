import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Navigation, Play } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop.jsx';
import { AudioPlayer } from './components/AudioPlayer.jsx';
import { Lightbox } from './components/Lightbox.jsx';
import { FloralDivider, SacredCross, WhatsAppIcon } from './components/Ornaments.jsx';
import { PortraitFrame } from './components/PortraitFrame.jsx';
import { Preloader } from './components/Preloader.jsx';

const GPS_URL = 'https://maps.app.goo.gl/Qwv9prwKqxnw2eUD8';
const GPS_EMBED_URL =
  'https://maps.google.com/maps?q=6.3917154,2.367636+(%C3%89glise%20Marie%20Auxiliatrice%20de%20M%C3%A8nontin)&hl=fr&z=16&output=embed';
const PRAYERS_WHATSAPP_URL = 'https://wa.me/22997776055';
const STUDIO_WHATSAPP_URL = 'https://wa.me/22948494906';

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Single audio instance state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  // Refs for restoring focus when closing Lightbox
  const photoARef = useRef(null);
  const photoBRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const attemptAudioPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
      setAutoplayBlocked(false);
    } catch {
      setIsPlaying(false);
      setAutoplayBlocked(true);
    }
  }, []);

  const handleEnterInvitation = useCallback(
    ({ fromUserGesture }) => {
      setPreloaderVisible((prev) => {
        if (!prev) return prev;
        return false;
      });
      // Attempt playback on entry (user gesture from button normally succeeds;
      // automatic open after readiness/timeout gracefully falls back to explicit button)
      if (fromUserGesture) {
        attemptAudioPlay();
      } else {
        attemptAudioPlay();
      }
    },
    [attemptAudioPlay]
  );

  const handleTogglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
      } catch {
        setAutoplayBlocked(true);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  const handleSeek = useCallback((nextTime) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onPlay = () => {
      setIsPlaying(true);
      setAutoplayBlocked(false);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const handleOpenLightbox = useCallback((imageData, triggerRef) => {
    lastTriggerRef.current = triggerRef;
    setLightboxImage(imageData);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxImage(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.current?.focus();
    }, 30);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        {/* Single unified audio element for Meiitod – Adieu */}
        <audio
          ref={audioRef}
          src="/media/meiitod-adieu.mp3"
          preload="metadata"
          loop
          playsInline
        />

        <AmbientBackdrop />

        <Preloader
          isVisible={preloaderVisible}
          onEnter={handleEnterInvitation}
        />

        {/* Subtle top prompt if browser blocked autoplay after automatic entry */}
        {!preloaderVisible && autoplayBlocked && !isPlaying && (
          <div className="audio-banner" role="region" aria-label="Commande musicale">
            <button
              type="button"
              className="audio-banner__btn"
              onClick={handleTogglePlay}
            >
              <Play size={15} aria-hidden="true" />
              <span>Écouter la musique</span>
            </button>
          </div>
        )}

        <main className="invitation-main" id="contenu-principal">
          {/* 1. Grand titre & 2. Sous-titre */}
          <motion.header
            className="hero-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: preloaderVisible ? 0 : 1, y: preloaderVisible ? 20 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-header__cross">
              <SacredCross size={44} />
            </div>
            <p className="hero-header__script" aria-hidden="true">
              En mémoire lumineuse
            </p>
            <h1 className="hero-header__title">Messe d&apos;action de grâce</h1>
            <p className="hero-header__verse">
              <span className="hero-header__quote">
                « Je suis la résurrection et la vie. »
              </span>{' '}
              <cite className="hero-header__ref">(Jn 11, 25)</cite>
            </p>
          </motion.header>

          {/* 3. Photo A — premier visuel de la page, grand format, cadre doré lumineux */}
          <PortraitFrame
            src="/media/photo-a.jpg"
            alt="Portrait commémoratif de Papa Élie Tohouèdé HOUESSOU en costume sombre et chapeau"
            caption="Papa Élie Tohouèdé HOUESSOU"
            variant="gold"
            size="large"
            onOpenLightbox={handleOpenLightbox}
            buttonRef={photoARef}
          />

          <FloralDivider />

          {/* 4. Titre INVITATION & 5. Texte d'invitation */}
          <motion.section
            className="invitation-intro"
            aria-labelledby="titre-invitation"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 id="titre-invitation" className="section-heading section-heading--wide">
              INVITATION
            </h2>
            <p className="invitation-intro__text">
              La famille HOUESSOU vous invite à la messe célébrée à l&apos;occasion de
              l&apos;anniversaire du retour à Dieu de notre bien-aimé
            </p>
          </motion.section>

          {/* 6. Photo B — cadre floral élégant */}
          <PortraitFrame
            src="/media/photo-b.jpg"
            alt="Portrait souriant de Pépé Élie Tohouèdé HOUESSOU en tenue traditionnelle bleu turquoise"
            caption="Pépé Élie Tohouèdé HOUESSOU"
            variant="floral"
            size="medium"
            onOpenLightbox={handleOpenLightbox}
            buttonRef={photoBRef}
          />

          {/* 7. Nom, 8. Date et lieu, 9. Bouton GPS */}
          <motion.section
            className="ceremony-details"
            aria-labelledby="nom-defunt"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 id="nom-defunt" className="honoree-name">
              Pépé Élie Tohouèdé HOUESSOU
            </h2>

            <div className="ceremony-card">
              <div className="ceremony-card__icon" aria-hidden="true">
                <Calendar size={20} />
              </div>
              <p className="ceremony-card__text">
                Dimanche 27 décembre 2026 à 11h00 en l’Église Marie Auxiliatrice de
                Mènontin
              </p>

              <div className="ceremony-map">
                <iframe
                  title="Localisation GPS — Église Marie Auxiliatrice de Mènontin"
                  src={GPS_EMBED_URL}
                  className="ceremony-map__iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <a
                  href={GPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ceremony-map__overlay"
                  aria-label="Ouvrir l’itinéraire GPS vers l’Église Marie Auxiliatrice de Mènontin sur Google Maps"
                >
                  <span className="ceremony-map__badge">
                    <Navigation size={15} aria-hidden="true" />
                    <span>Église Marie Auxiliatrice de Mènontin · Cliquer pour y aller</span>
                  </span>
                </a>
              </div>

              <div className="ceremony-card__action">
                <a
                  href={GPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MapPin size={18} aria-hidden="true" />
                  <span>Ouvrir la localisation GPS</span>
                </a>
              </div>
            </div>
          </motion.section>

          <FloralDivider />

          {/* 10. Titre Renseignements et prières & 11. Lien WhatsApp */}
          <motion.section
            className="prayers-section"
            aria-labelledby="titre-prieres"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 id="titre-prieres" className="section-heading">
              Renseignements et prières
            </h2>
            <a
              href={PRAYERS_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold prayers-section__link"
            >
              <WhatsAppIcon size={19} />
              <span>Cliquez ici pour envoyer vos prières et renseignements</span>
            </a>
          </motion.section>

          {/* 12. Lecteur audio Meiitod – Adieu */}
          <AudioPlayer
            isPlaying={isPlaying}
            isMuted={isMuted}
            currentTime={currentTime}
            duration={duration}
            autoplayBlocked={autoplayBlocked}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onSeek={handleSeek}
          />

          {/* 13. Message du deuxième anniversaire */}
          <motion.section
            className="blessing-section"
            aria-label="Message commémoratif"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="blessing-section__text">
              En ce deuxième anniversaire, portez-le dans vos prières&nbsp;!
            </p>
            <p className="blessing-section__signature" aria-hidden="true">
              Famille Houessou
            </p>
          </motion.section>
        </main>

        {/* 14. Pied de page */}
        <footer className="site-footer">
          <div className="site-footer__inner">
            <FloralDivider className="site-footer__divider" />
            <h3 className="site-footer__title">
              Vous Souhaitez une Invitation Digitale d&apos;Exception&nbsp;?
            </h3>
            <p className="site-footer__desc">
              Vous organisez des <strong>obsèques solennelles</strong>, un{' '}
              <strong>mariage grandiose</strong>, un{' '}
              <strong>anniversaire d&apos;honneur</strong> ou une réception privée&nbsp;?
              Offrez à vos invités une expérience interactive inoubliable avec musique,
              3D, guidage GPS et partage WhatsApp instantané.
            </p>
            <a
              href={STUDIO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon size={19} />
              <span>Nous contacter sur WhatsApp</span>
            </a>
          </div>
        </footer>

        <Lightbox image={lightboxImage} onClose={handleCloseLightbox} />
      </div>
    </MotionConfig>
  );
}
