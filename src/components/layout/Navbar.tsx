import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { EASE_ARCHITECTURAL } from '../../utils/motion';
import { Button, Container } from '../common';

interface NavItem {
  label: string;
  to: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE_ARCHITECTURAL }}
      className="sticky top-0 z-40 border-b border-[#E2E8E5] bg-white/95 backdrop-blur-sm"
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-xl font-bold tracking-tight text-[#174C3C] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85"
          >
            RAFSAN
          </Link>

          {/* Zone 2: Concise single-line navigation links with animated active indicator */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active ? 'text-[#174C3C]' : 'text-[#52605A] hover:text-[#17211D]'
                  }`}
                >
                  <span className="inline-block transition-transform duration-200 hover:-translate-y-0.5">
                    {item.label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ duration: 0.4, ease: EASE_ARCHITECTURAL }}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-[#174C3C]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.div
              className="hidden md:block"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            >
              <Button to="/contact" size="sm" variant="primary">
                Schedule Visit
              </Button>
            </motion.div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8E5] text-[#17211D] transition-colors hover:bg-[#F5F7F6] md:hidden"
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile navigation drawer */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
              className="overflow-hidden border-t border-[#E2E8E5] md:hidden"
            >
              <div className="flex flex-col gap-1 py-4">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.04,
                      ease: EASE_ARCHITECTURAL,
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#DCEBE3] text-[#174C3C]'
                            : 'text-[#17211D] hover:bg-[#F5F7F6]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
                <div className="pt-2">
                  <Button
                    to="/contact"
                    variant="primary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Schedule Visit
                  </Button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </Container>
    </motion.header>
  );
}
