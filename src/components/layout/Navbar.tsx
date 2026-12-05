import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigationLinks } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { BrandLogo } from '@/components/common/BrandLogo';
import { cn } from '@/lib/utils';

/**
 * Top Navigation Bar:
 * - Desktop / Laptop (md+): Exact 80px Figma Desktop Header with horizontal links,
 *   #e8c086 "Book a consultation" CTA button, and #041533 profile badge.
 * - Mobile (< md): Exact 64px Figma Mobile Header (3:889) with BrandLogo on left,
 *   Hamburger menu button first + #041533 account badge second (no phone icon),
 *   and full-height z-[60] Figma slide-in drawer (3:900) so bottom bar never overlaps it.
 */
export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isOpen, toggle, close } = useMobileMenu();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    close();
  }, [location.pathname, close]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-[24px]',
          'h-[64px] bg-[rgba(250,248,244,0.9)] shadow-[0px_1px_8px_0px_rgba(0,0,0,0.04)]',
          'md:h-[80px] md:bg-white/95 md:shadow-[0px_1px_8px_0px_rgba(27,42,73,0.05)]',
          isScrolled && 'md:bg-white/95'
        )}
      >
        <div className="container-page h-full flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Logo - Institutional wordmark */}
          <Link
            to="/"
            className="flex items-center min-w-0 shrink focus-visible:outline-primary group py-0.5"
            aria-label={`${siteConfig.name} Home`}
          >
            <BrandLogo theme="light" size="md" />
          </Link>

          {/* Desktop Navigation Links (Laptop / Desktop unchanged) */}
          <nav
            className="hidden md:flex items-center gap-[32px]"
            aria-label="Main Navigation"
          >
            {navigationLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.href);

              return (
                <Link
                  key={link.id}
                  to={link.href}
                  className={cn(
                    'relative transition-colors font-body whitespace-nowrap',
                    isActive
                      ? 'text-[#041533] font-bold text-[15px] leading-[24px] pb-[6px] border-b-2 border-[#af8c56]'
                      : 'text-[#45464e] hover:text-[#041533] font-semibold text-[14px] leading-[20px] tracking-[0.56px]'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-[4px] md:gap-[16px] shrink-0">
            {/* CTA Button (Laptop / Desktop) - #e8c086 "Book a consultation" matching Figma */}
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[12px] bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] rounded-[4px] transition-colors whitespace-nowrap"
            >
              Book a consultation
            </Link>

            {/* Profile Avatar Button (Laptop / Desktop matching Figma 32x32 rounded-[12px] #041533) */}
            <Link
              to="/contact"
              className="hidden md:flex size-[32px] rounded-[12px] bg-[#041533] text-white items-center justify-center hover:bg-[#1b2a49] transition-colors shadow-2xs"
              aria-label="Client portal"
            >
              <User className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Action 1: Hamburger Menu Button (First icon matching Figma 3:893) */}
            <button
              type="button"
              onClick={toggle}
              className="md:hidden size-[44px] flex items-center justify-center rounded-[4px] hover:bg-black/5 focus-visible:outline-primary shrink-0 transition-colors cursor-pointer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              <img
                src={
                  isOpen
                    ? '/images/icon-figma-mob-close.svg'
                    : '/images/icon-figma-mob-menu.svg'
                }
                alt=""
                aria-hidden="true"
                className={isOpen ? 'size-[14px]' : 'w-[18px] h-[12px]'}
              />
            </button>

            {/* Mobile Action 2: Account Icon Badge (Second icon matching Figma 3:897) */}
            <Link
              to="/contact"
              className="md:hidden ml-[4px] size-[32px] rounded-[12px] bg-[#041533] text-white flex items-center justify-center hover:bg-[#1b2a49] transition-colors shrink-0"
              aria-label="Account portal"
            >
              <img
                src="/images/icon-figma-mob-account.svg"
                alt=""
                aria-hidden="true"
                className="size-[12px]"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (z-[60] above MobileBottomNav so bottom never overlaps) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              className="fixed inset-0 z-[60] bg-[rgba(4,21,51,0.4)] backdrop-blur-[4px] md:hidden"
              aria-hidden="true"
            />

            {/* Slide-in Menu Drawer (Matches Figma 3:901) */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-[60] w-[325px] max-w-[85vw] bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col justify-between overflow-y-auto md:hidden"
            >
              <div className="p-[24px]">
                {/* Drawer Header with Logo & Close Button */}
                <div className="flex items-center justify-between pb-[16px]">
                  <Link
                    to="/"
                    onClick={close}
                    className="flex items-center min-w-0 shrink"
                    aria-label={`${siteConfig.name} Home`}
                  >
                    <BrandLogo theme="light" size="sm" />
                  </Link>
                  <button
                    type="button"
                    onClick={close}
                    className="w-[42px] h-[44px] flex items-center justify-center rounded-[4px] hover:bg-slate-100 transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <img
                      src="/images/icon-figma-mob-close.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-[14px]"
                    />
                  </button>
                </div>

                {/* Nav Links List */}
                <nav className="flex flex-col pt-[16px] gap-[4px]">
                  {[
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services' },
                    { label: 'Training', href: '/training' },
                    { label: 'About & Partners', href: '/about' },
                    { label: 'Contact', href: '/contact' },
                  ].map((link) => {
                    const isActive =
                      link.href === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(link.href);

                    return (
                      <Link
                        key={link.label}
                        to={link.href}
                        onClick={close}
                        className={cn(
                          'h-[44px] px-[4px] flex items-center font-body text-[17px] leading-[24px] transition-colors text-left',
                          isActive
                            ? 'text-[#041533] font-bold'
                            : 'text-[#121d26] font-semibold hover:text-[#041533]'
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                {/* Golden "Book a consultation" CTA button */}
                <div className="pt-[24px]">
                  <Link
                    to="/contact"
                    onClick={close}
                    className="w-full h-[48px] bg-[#e8c086] hover:bg-[#dfb271] text-[#211300] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[16px] rounded-[2px] flex items-center justify-center gap-[8px] transition-all"
                  >
                    <img
                      src="/images/icon-figma-mob-cal.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-[15px] h-[16.667px] shrink-0"
                    />
                    <span>Book a consultation</span>
                  </Link>
                </div>
              </div>

              {/* Drawer Footer Box (Thane Office matching Figma 3:926) */}
              <div className="bg-[#ecf4ff] p-[24px] flex flex-col gap-[4px] shrink-0">
                <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e]">
                  THANE OFFICE
                </span>
                <a
                  href="mailto:advisory@rgconsultancy.com"
                  className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] hover:text-[#041533] transition-colors break-all"
                >
                  advisory@rgconsultancy.com
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
