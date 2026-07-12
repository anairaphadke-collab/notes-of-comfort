import type { ReactNode } from 'react';

interface ScrollingGalleryProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  /** Seconds for one full loop of the track. Lower = faster. */
  speed?: number;
  className?: string;
  itemKey: (item: T, index: number) => string;
}

/**
 * Continuous, infinite-loop horizontal photo gallery.
 * - Scrolls automatically from left to right.
 * - Loops seamlessly (the item list is duplicated so the seam is invisible).
 * - Pauses on hover via CSS (see .scrolling-gallery in index.css).
 */
export default function ScrollingGallery<T>({
  items,
  renderItem,
  speed = 32,
  className = '',
  itemKey,
}: ScrollingGalleryProps<T>) {
  const loopItems = [...items, ...items];

  return (
    <div className={`scrolling-gallery ${className}`}>
      <div
        className="scrolling-gallery-track gap-6 md:gap-8 py-2"
        style={{ animationDuration: `${speed}s` }}
      >
        {loopItems.map((item, index) => (
          <div className="scrolling-gallery-item" key={`${itemKey(item, index)}-${index}`}>
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
}
