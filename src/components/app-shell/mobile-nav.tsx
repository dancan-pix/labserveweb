'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MenuIcon } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/custom/link-button';
import { enquiryHref } from '@/config/enquiries';
import { labserve, labserveNav } from '@/config/labserve';

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant='outline' size='icon' aria-label='Open menu'>
            <MenuIcon />
          </Button>
        }
      />
      <SheetContent side='right' className='overflow-y-auto'>
        <SheetHeader>
          <SheetTitle>{labserve.name}</SheetTitle>
          <SheetDescription>{labserve.description}</SheetDescription>
        </SheetHeader>
        <div className='flex flex-col gap-2 px-4'>
          <LinkButton
            href={enquiryHref('repair')}
            onClick={() => setOpen(false)}
          >
            Get help with an instrument
          </LinkButton>
          <LinkButton
            href={labserve.booking}
            onClick={() => setOpen(false)}
            variant='outline'
          >
            Book a free consultation
          </LinkButton>
        </div>
        <nav aria-label='Site' className='flex flex-col gap-6 px-4 pb-8'>
          {labserveNav.map(section => (
            <div key={section.href} className='flex flex-col gap-2'>
              <Link
                href={section.href}
                onClick={() => setOpen(false)}
                className='type-h4 text-fg underline-offset-4 hover:underline'
              >
                {section.label}
              </Link>
              {section.children ? (
                <ul className='border-border-divider flex flex-col gap-3 border-l pl-4'>
                  {section.children.map(child => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className='type-body-sm text-fg-muted hover:text-fg underline-offset-4 hover:underline'
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <ul className='border-border-divider flex flex-col gap-3 border-t pt-5'>
            <li>
              <Link
                href={labserve.portal}
                onClick={() => setOpen(false)}
                className='type-h4 text-fg hover:underline'
              >
                Client portal
              </Link>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
