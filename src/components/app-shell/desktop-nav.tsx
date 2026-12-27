'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { LabNavItem } from '@/config/labserve';

/**
 * Desktop navigation from `lg` up.
 *
 * Each section owns its own panel, anchored directly beneath its trigger.
 * This replaces the shared-viewport menu, where one panel slides sideways
 * between triggers — the movement draws the eye away from the thing that was
 * clicked, and at this width the panel ended up nowhere near its own label.
 *
 * Built from a button and a div rather than a menu primitive, because this is
 * a set of links, not a menu: it takes no arrow-key model, and a screen
 * reader should hear "button, expanded" followed by a list of links. What it
 * does implement, because a hand-rolled disclosure usually forgets:
 *
 *   - `aria-expanded` and `aria-controls` on the trigger
 *   - Escape closes and returns focus to the trigger
 *   - clicking outside closes
 *   - focus leaving the group closes, so tabbing past does not strand a panel
 *   - hover opens on a pointer, and closes on leave, with no timers
 *
 * Everything comes from src/config/labserve.ts.
 */
export function DesktopNav({ sections }: { sections: LabNavItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      triggerRefs.current[open]?.focus();
      setOpen(null);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  /**
   * Close when the pointer leaves the whole navigation.
   *
   * Bound through a ref rather than an `onMouseLeave` prop on the <nav>: a
   * mouse handler on a non-interactive element is a lint error for good
   * reason, since it usually means an affordance only a mouse can reach.
   * Here hover is an enhancement — the panel opens from the button on click
   * or Enter and closes on Escape, blur and outside click — so the behaviour
   * is right and only the attachment point was wrong.
   */
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const onLeave = () => setOpen(null);
    // `focusout` rather than React's onBlur, for the same reason: both belong
    // on the element, neither belongs in JSX on a <nav>. This is what keeps
    // tabbing past the navigation from leaving a panel open behind you.
    const onFocusOut = (event: FocusEvent) => {
      if (!node.contains(event.relatedTarget as Node)) setOpen(null);
    };
    node.addEventListener('mouseleave', onLeave);
    node.addEventListener('focusout', onFocusOut);
    return () => {
      node.removeEventListener('mouseleave', onLeave);
      node.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <nav aria-label='Sections' ref={containerRef} className='hidden lg:block'>
      <ul className='flex items-center gap-1'>
        {sections.map(section => {
          const panelId = `nav-panel-${section.href.replace(/\W+/g, '-')}`;
          const isOpen = open === section.href;

          if (!section.children?.length) {
            return (
              <li key={section.href}>
                <Link
                  href={section.href}
                  className='type-label h-control-sm rounded-pill text-fg-secondary hover:bg-surface-hover hover:text-fg flex items-center px-3 transition-colors'
                >
                  {section.label}
                </Link>
              </li>
            );
          }

          return (
            <li key={section.href} className='relative'>
              <button
                type='button'
                ref={node => {
                  triggerRefs.current[section.href] = node;
                }}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={event =>
                  setOpen(event.detail === 0 && isOpen ? null : section.href)
                }
                // Hover opens from the trigger itself, which IS interactive.
                onMouseEnter={() => setOpen(section.href)}
                className={cn(
                  'type-label h-control-sm rounded-pill flex items-center gap-1.5 px-3 transition-colors',
                  isOpen
                    ? 'bg-surface-hover text-fg'
                    : 'text-fg-secondary hover:bg-surface-hover hover:text-fg'
                )}
              >
                {section.label}
                <ChevronDownIcon
                  aria-hidden
                  className={cn(
                    'duration-fast size-4 transition-transform',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>

              <div
                id={panelId}
                hidden={!isOpen}
                className='z-popover absolute top-full left-0 pt-2'
              >
                <div className='border-border bg-surface-elevated shadow-floating w-[26rem] rounded-xl border p-2'>
                  <p className='type-caption text-fg-muted px-3 pt-2 pb-3'>
                    {section.description}
                  </p>
                  <ul className='flex flex-col'>
                    {section.children.map(child => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpen(null)}
                          className='hover:bg-surface-hover focus-visible:bg-surface-hover block rounded-lg px-3 py-2.5 transition-colors'
                        >
                          <span className='type-label text-fg block'>
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className='type-caption text-fg-muted mt-0.5 block'>
                              {child.description}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
