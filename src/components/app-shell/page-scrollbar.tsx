'use client';

import { useEffect, useRef, type PointerEvent } from 'react';

/** Space above and below the thumb, and the shortest it gets, in pixels. */
const INSET = 4;
const SHORTEST = 40;

const page = () => document.documentElement;

function measure() {
  const { scrollHeight, clientHeight, scrollTop } = page();
  const track = clientHeight - INSET * 2;
  const thumb = Math.max(SHORTEST, (track * clientHeight) / scrollHeight);
  const distance = scrollHeight - clientHeight;
  return {
    distance,
    thumb,
    travel: track - thumb,
    top:
      distance > 0 ? INSET + (scrollTop / distance) * (track - thumb) : INSET,
  };
}

/**
 * The page's scrollbar, floating over the content with nothing behind it.
 *
 * It only shows where the page is and lets a mouse drag it: the wheel, keys and
 * touch scroll the page as they always do. So it is hidden from assistive
 * technology, which has its own ways to move. Styles: styles/scrollbar.css.
 */
export function PageScrollbar() {
  const bar = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  /** Where on the thumb it was picked up. Null when not dragging. */
  const grip = useRef<number | null>(null);

  useEffect(() => {
    const place = () => {
      const { distance, thumb: height, top } = measure();
      bar.current?.toggleAttribute('data-needed', distance > 1);
      if (!thumb.current) return;
      thumb.current.style.height = height + 'px';
      thumb.current.style.transform = `translateY(${top}px)`;
    };
    place();
    const resized = new ResizeObserver(place);
    resized.observe(document.body);
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      resized.disconnect();
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, []);

  const scrollTo = (pointer: number) => {
    const { distance, travel } = measure();
    window.scrollTo({
      top: ((pointer - (grip.current ?? 0) - INSET) / travel) * distance,
      behavior: 'instant',
    });
  };

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const { thumb: height, top } = measure();
    const on = event.clientY >= top && event.clientY <= top + height;
    // Pressing beside the thumb brings its middle to the pointer.
    grip.current = on ? event.clientY - top : height / 2;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.toggleAttribute('data-dragging', true);
    if (!on) scrollTo(event.clientY);
  };
  const stop = (event: PointerEvent<HTMLDivElement>) => {
    grip.current = null;
    event.currentTarget.removeAttribute('data-dragging');
  };

  return (
    <div
      ref={bar}
      aria-hidden
      className='page-scrollbar'
      onPointerDown={start}
      onPointerMove={event => grip.current !== null && scrollTo(event.clientY)}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <span ref={thumb} />
    </div>
  );
}
