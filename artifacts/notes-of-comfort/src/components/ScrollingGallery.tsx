import { useState, type ReactNode } from 'react';

interface ScrollingGalleryProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  /** Seconds for one full loop of the track. Lower = faster. */
  speed?: number;
  className?: string;
  itemKey: (item: T, index: number) => string;
  /** Visual style of the play/pause control. Defaults to light background usage. */
  controlVariant?: 'light' | 'dark';
}

/**
 * Continuous, infinite-loop horizontal photo gallery.
 * - Scrolls automatically from left to right.
 * - Loops seamlessly (the item list is duplicated so the seam is invisible).
 * - Includes an explicit play/pause button; hovering images no longer pauses it.
 */
export default function ScrollingGallery<T>({
  items,
  renderItem,
  speed = 32,
  className = '',
  itemKey,
  controlVariant = 'light',
}: ScrollingGalleryProps<T>) {
  const [isPlaying, setIsPlaying] = useState(true);
  const loopItems = [...items, ...items];

  const buttonClasses =
    controlVariant === 'dark'
      ? 'border-white/40 bg-transparent text-white hover:bg-white/10'
      : 'border-primary/30 bg-white text-primary hover:bg-primary/5';

  return (
    <div>
      <div className={`scrolling-gallery ${className}`}>
        <div
          className="scrolling-gallery-track gap-6 md:gap-8 py-2"
          style={{
            animationDuration: `${speed}s`,
            animationPlayState: isPlaying ? 'running' : 'paused',
          }}
        >
          {loopItems.map((item, index) => (
            <div className="scrolling-gallery-item" key={`${itemKey(item, index)}-${index}`}>
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-8">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause gallery scrolling' : 'Play gallery scrolling'}
          aria-pressed={!isPlaying}
          className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors duration-200 ${buttonClasses}`}
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="3" y="2" width="4" height="12" rx="1" />
              <rect x="9" y="2" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4 2.5v11l10-5.5-10-5.5z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
