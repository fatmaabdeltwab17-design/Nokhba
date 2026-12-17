import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { BodyType, ImageRecord } from '../types';

interface ExhibitionMediaProps {
  record: ImageRecord;
  bodyType?: BodyType;
  paintHex?: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showAngleCaption?: boolean;
  compactFallback?: boolean;
}

export function ExhibitionMedia({
  record,
  paintHex,
  title,
  className = '',
  imgClassName = 'object-cover w-full h-full',
  priority = false,
  showAngleCaption = false,
  compactFallback = false,
}: ExhibitionMediaProps) {
  const { lang } = useLanguage();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [record.src]);

  const altText = record.alt[lang];
  const showImage = Boolean(record.src) && !errored;

  return (
    <div
      className={`relative overflow-hidden bg-[#15171A] ${className}`}
      aria-label={showImage ? undefined : altText}
    >
      {showImage ? (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#23262B] via-[#17191D] to-[#2B0E17] animate-pulse"
              aria-hidden="true"
            />
          )}
          <img
            ref={imgRef}
            src={record.src!}
            alt={altText}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`${imgClassName} transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={altText}
          className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1E22] via-[#15171A] to-[#251218] ${
            compactFallback ? 'p-2' : 'p-6 gap-2'
          }`}
        >
          {paintHex && (
            <span
              aria-hidden="true"
              className={`rounded-full border border-[#C8A464]/50 ${
                compactFallback ? 'w-3 h-3 mb-1' : 'w-5 h-5 mb-1'
              }`}
              style={{ backgroundColor: paintHex }}
            />
          )}
          <p
            className={`font-display text-[#F6F2E9]/85 text-center ${
              compactFallback
                ? 'text-[11px] leading-tight line-clamp-2'
                : 'text-lg sm:text-xl max-w-md'
            }`}
          >
            {compactFallback ? altText.split('—').pop()?.trim() || title || altText : altText}
          </p>
        </div>
      )}

      {showAngleCaption && showImage && (
        <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-[11px] text-[#F6F2E9]/85 bg-black/55 backdrop-blur-sm px-3 py-1.5 rounded-md border border-[#C8A464]/25 pointer-events-none">
          <span className="truncate">{altText}</span>
        </div>
      )}
    </div>
  );
}
