'use client';

import { useEffect } from 'react';

import { prefersReducedMotion, readDuration, readToken } from '@/lib/motion';

const REVEAL = '[data-reveal]';
const kindOf = (el: Element) => el.getAttribute('data-reveal') ?? '';
const isGroup = (el: Element) => kindOf(el).startsWith('stagger');

/** Where an element starts from. It always ends where the page put it. */
function startOf(kind: string, wide: boolean): Keyframe {
  if (kind === 'draw') return { clipPath: 'inset(0 100% 0 0)' };
  if (kind.endsWith('zoom')) return { opacity: 0, scale: '0.9' };
  // Sideways only where there is room for it.
  if (wide && kind === 'left') return { opacity: 0, translate: '-3rem 0' };
  if (wide && kind === 'right') return { opacity: 0, translate: '3rem 0' };
  return { opacity: 0, translate: '0 2rem' };
}

/**
 * Runs the scroll motion for the whole site, so a page only adds an attribute:
 *
 *   data-reveal='up|left|right|zoom'   arrives the first time it is reached
 *   data-reveal='stagger'              its children arrive one after another
 *   data-reveal='stagger-zoom'         the same, growing into place
 *   data-reveal='draw'                 is drawn from left to right
 *   data-step-line                     inside a group: runs on after its step
 *
 * Every element waits on the first frame of a paused animation. Nothing is
 * hidden by CSS and no attribute is written, so the page is complete without
 * JavaScript, in print and with reduced motion, and hydration is not disturbed.
 * What is on screen at the start is left alone, so nothing painted disappears.
 *
 * In a group each child is watched on its own: those that arrive together
 * follow one another, and on a phone, where they are stacked, each waits until
 * it is reached.
 */
export function MotionDirector() {
  useEffect(() => {
    const root = document.documentElement;

    const onScroll = () => root.toggleAttribute('data-scrolled', scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const stopScroll = () => window.removeEventListener('scroll', onScroll);
    if (prefersReducedMotion()) return stopScroll;

    const wide = window.matchMedia('(min-width: 64rem)').matches;
    const reveal = readDuration('--duration-reveal');
    const draw = readDuration('--duration-draw');
    const step = readDuration('--motion-stagger-step');
    const enter = readToken('--ease-enter-value');
    const inOut = readToken('--ease-in-out-value');

    const waiting = new Map<Element, Animation[]>();
    const handled = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      entries => {
        let order = 0;
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const delay = Math.min(order++, 5) * step;
          for (const animation of waiting.get(target) ?? []) {
            const effect = animation.effect;
            const own = effect?.getTiming().delay ?? 0;
            effect?.updateTiming({ delay: own + delay });
            animation.play();
          }
          waiting.delete(target);
          observer.unobserve(target);
        }
      },
      // No threshold: a share of a very tall element may never fit on screen.
      { rootMargin: '0px 0px -12% 0px' }
    );

    const hold = (
      el: Element,
      from: Keyframe,
      timing: KeyframeAnimationOptions
    ) => {
      const animation = el.animate([from, {}], {
        fill: 'backwards',
        ...timing,
      });
      animation.pause();
      return animation;
    };

    const watchOne = (el: Element, kind: string, fresh = false) => {
      if (handled.has(el) || el.tagName === 'SCRIPT') return;
      handled.add(el);
      // Something just added has not been painted, so it can still arrive.
      const box = el.getBoundingClientRect();
      if (!fresh && box.top < innerHeight && box.bottom > 0) return;

      const drawn = kind === 'draw';
      const held = [
        hold(el, startOf(kind, wide), {
          duration: drawn ? draw : reveal,
          easing: drawn ? inOut : enter,
        }),
      ];
      const line = el.querySelector(':scope > [data-step-line]');
      if (line)
        held.push(
          hold(
            line,
            { scale: wide ? '0 1' : '1 0' },
            { duration: reveal, delay: reveal / 3, easing: inOut }
          )
        );
      waiting.set(el, held);
      observer.observe(el);
    };
    const watch = (el: Element) => {
      if (isGroup(el))
        for (const child of el.children) watchOne(child, kindOf(el));
      else watchOne(el, kindOf(el));
    };

    document.querySelectorAll(REVEAL).forEach(watch);

    // Pages reached by a link, and list items added later.
    const arrivals = new MutationObserver(records => {
      for (const { addedNodes, removedNodes } of records) {
        for (const node of removedNodes)
          if (node instanceof Element)
            for (const el of waiting.keys())
              if (node.contains(el) && !el.isConnected) {
                waiting.delete(el);
                observer.unobserve(el);
              }
        for (const node of addedNodes) {
          if (!(node instanceof Element) || !node.isConnected) continue;
          const parent = node.parentElement;
          if (parent && isGroup(parent)) watchOne(node, kindOf(parent), true);
          if (node.matches(REVEAL)) watch(node);
          node.querySelectorAll(REVEAL).forEach(watch);
        }
      }
    });
    arrivals.observe(document.body, { childList: true, subtree: true });

    const release = () => {
      for (const held of waiting.values())
        for (const animation of held) animation.cancel();
      waiting.clear();
    };
    window.addEventListener('beforeprint', release);
    root.dataset.motion = 'on';

    return () => {
      stopScroll();
      window.removeEventListener('beforeprint', release);
      arrivals.disconnect();
      observer.disconnect();
      release();
    };
  }, []);

  return null;
}
