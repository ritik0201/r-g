import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navItems = [
  {
    label: 'Home',
    href: '/',
    icon: '/images/icon-figma-nav-home.svg',
    iconSizeClass: 'w-[18.333px] h-[16.5px]',
  },
  {
    label: 'Services',
    href: '/services',
    icon: '/images/icon-figma-nav-services.svg',
    iconSizeClass: 'w-[18.333px] h-[17.417px]',
  },
  {
    label: 'Training',
    href: '/training',
    icon: '/images/icon-figma-nav-training.svg',
    iconSizeClass: 'w-[20.167px] h-[16.5px]',
  },
  {
    label: 'Contact',
    href: '/contact',
    icon: '/images/icon-figma-nav-contact.svg',
    iconSizeClass: 'w-[18.333px] h-[14.667px]',
  },
];

/**
 * Mobile Bottom Navigation Bar:
 * Fixed bottom bar on mobile viewports (< md / 768px) matching Figma 3:931
 * with rgba(250,248,244,0.9) backdrop blur and subtle top shadow (z-40 below z-[60] drawer).
 */
export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 h-[64px] bg-[rgba(250,248,244,0.9)] backdrop-blur-[24px] shadow-[0px_-1px_8px_0px_rgba(0,0,0,0.04)] px-[4px] md:hidden flex items-center"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="flex items-center justify-around w-full max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex flex-col items-center justify-center h-[48px] min-w-[56px] px-[8px] transition-colors"
            >
              <img
                src={item.icon}
                alt=""
                aria-hidden="true"
                className={cn(item.iconSizeClass, 'shrink-0 mb-[2px]')}
              />
              <span
                className={cn(
                  'font-body font-medium text-[11px] leading-[14px] tracking-[0.88px]',
                  isActive ? 'text-[#041533] font-semibold' : 'text-[#45464e]'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
