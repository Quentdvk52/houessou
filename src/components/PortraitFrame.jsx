import React from 'react';
import { Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { BotanicalCorner } from './Ornaments.jsx';

export function PortraitFrame({
  src,
  alt,
  caption,
  variant = 'gold',
  size = 'large',
  onOpenLightbox,
  buttonRef,
}) {
  return (
    <motion.figure
      className={`portrait-section portrait-section--${size}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`portrait-frame portrait-frame--${variant}`}>
        <div className="portrait-frame__halo" aria-hidden="true" />
        <div className="portrait-frame__outer-border" aria-hidden="true" />
        <div className="portrait-frame__inner-border" aria-hidden="true" />

        <BotanicalCorner position="top-left" variant={variant} />
        <BotanicalCorner position="top-right" variant={variant} />
        <BotanicalCorner position="bottom-left" variant={variant} />
        <BotanicalCorner position="bottom-right" variant={variant} />

        <button
          ref={buttonRef}
          type="button"
          className="portrait-frame__trigger"
          onClick={() => onOpenLightbox({ src, alt, caption }, buttonRef)}
          aria-label={`Agrandir la photo : ${caption}`}
        >
          <span className="portrait-frame__media">
            <img
              src={src}
              alt={alt}
              className="portrait-frame__img"
              loading={size === 'large' ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="portrait-frame__sheen" aria-hidden="true" />
          </span>
          <span className="portrait-frame__zoom-badge" aria-hidden="true">
            <Maximize2 size={15} />
            <span>Agrandir</span>
          </span>
        </button>
      </div>
    </motion.figure>
  );
}
