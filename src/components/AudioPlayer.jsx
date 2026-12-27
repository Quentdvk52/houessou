import React from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayer({
  isPlaying,
  isMuted,
  currentTime,
  duration,
  autoplayBlocked,
  onTogglePlay,
  onToggleMute,
  onSeek,
}) {
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.section
      className="audio-section"
      aria-label="Lecteur audio commémoratif"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="audio-card">
        <div className="audio-card__header">
          <div className="audio-card__icon-wrap" aria-hidden="true">
            <Music size={18} />
          </div>
          <div className="audio-card__meta">
            <span className="audio-card__label">Hommage musical</span>
            <p className="audio-card__title">Meiitod – Adieu</p>
          </div>
          <div
            className={`audio-card__bars ${isPlaying ? 'audio-card__bars--active' : ''}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        {autoplayBlocked && !isPlaying && (
          <div className="audio-card__autoplay-notice">
            <p className="audio-card__autoplay-text">
              La lecture automatique est mise en pause par votre navigateur.
            </p>
            <button
              type="button"
              className="btn-gold audio-card__autoplay-btn"
              onClick={onTogglePlay}
            >
              <Play size={16} aria-hidden="true" />
              <span>Écouter la musique</span>
            </button>
          </div>
        )}

        <div className="audio-card__controls">
          <button
            type="button"
            className="audio-card__play-btn"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Mettre en pause Meiitod – Adieu' : 'Écouter la musique Meiitod – Adieu'}
          >
            {isPlaying ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
          </button>

          <div className="audio-card__timeline">
            <div className="audio-card__slider-wrap">
              <div
                className="audio-card__slider-fill"
                style={{ width: `${progressPercent}%` }}
                aria-hidden="true"
              />
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={(e) => onSeek(Number(e.target.value))}
                className="audio-card__slider"
                aria-label="Position de lecture audio"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration || 0)}
                aria-valuenow={Math.round(currentTime)}
                aria-valuetext={`${formatTime(currentTime)} sur ${formatTime(duration)}`}
              />
            </div>
            <div className="audio-card__times">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <button
            type="button"
            className="audio-card__mute-btn"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
          >
            {isMuted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
