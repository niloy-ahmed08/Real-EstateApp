import { Link } from 'react-router-dom';
import { Container } from '../common';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8E5] bg-white text-[#17211D]">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-[#174C3C]"
            >
              RAFSAN
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52605A]">
              Contemporary residential and commercial properties across Dhaka, Chattogram, Sylhet, Rajshahi, and Cox&apos;s Bazar. Designed with quiet architectural clarity and transparent land-title stewardship.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#17211D]">Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52605A]">
              <li>
                <Link to="/properties" className="hover:text-[#174C3C] transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#174C3C] transition-colors">
                  About RAFSAN
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#174C3C] transition-colors">
                  Schedule a Visit
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#17211D]">Cities</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#52605A]">
              <li>
                <Link to="/properties?city=Dhaka" className="hover:text-[#174C3C] transition-colors">
                  Dhaka
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?city=Chattogram"
                  className="hover:text-[#174C3C] transition-colors"
                >
                  Chattogram
                </Link>
              </li>
              <li>
                <Link to="/properties?city=Sylhet" className="hover:text-[#174C3C] transition-colors">
                  Sylhet
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?city=Rajshahi"
                  className="hover:text-[#174C3C] transition-colors"
                >
                  Rajshahi
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?city=Cox's%20Bazar"
                  className="hover:text-[#174C3C] transition-colors"
                >
                  Cox&apos;s Bazar
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#17211D]">Dhaka Office</h3>
            <address className="mt-3 space-y-2 text-sm not-italic text-[#52605A]">
              <p>Plot 48, Gulshan Avenue</p>
              <p>Gulshan 2, Dhaka 1212, Bangladesh</p>
              <p className="pt-1 tabular-nums text-[#17211D]">+880 1700-000000</p>
              <p>advisory@rafsanrealestate.bd</p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8E5] pt-6 text-xs text-[#52605A] sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} RAFSAN Real Estate Ltd. All rights reserved.</p>
          <p>Dhaka · Chattogram · Sylhet · Rajshahi · Cox&apos;s Bazar</p>
        </div>
      </Container>
    </footer>
  );
}
