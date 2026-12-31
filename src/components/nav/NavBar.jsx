import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { FaArrowUp, FaBars, FaTimes } from "react-icons/fa";
import { PAGE_IDS } from "../../pages";

// Plain anchor links (smooth scrolling comes from CSS) so the nav works on
// every page and crawlers can follow every page directly.
const navLinks = [
  { label: "Home", href: "/", pageId: "home" },
  { label: "AI Integration", href: "/ai-integration/", pageId: "ai-integration" },
  { label: "Website Plans", href: "/websites/", pageId: "websites", highlight: true },
  { label: "AI Guide", href: "/guides/ai-for-alabama-businesses/", pageId: "ai-guide" },
  { label: "North Alabama", href: "/north-alabama/", pageId: "north-alabama" },
  { label: "Contact", href: "/#contact-me", pageId: null },
];

const NavBar = ({ page = "home" }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-professional-black/85 border-b border-professional-midgrey/50">
        <nav aria-label="Primary navigation" className="max-w-screen-lg mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <a
              href="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-professional-yellow rounded-lg"
            >
              <img
                src="/favicon.svg"
                alt="Paul Johns monogram"
                width={36}
                height={36}
                className="w-9 h-9 rounded-lg transition-transform group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="block font-display font-bold text-white text-base tracking-tight group-hover:text-professional-yellow transition-colors">
                  Paul Johns
                </span>
                <span className="block text-xs text-professional-silver">
                  AI &amp; Web · North Alabama
                </span>
              </div>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="primary-nav-links"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-professional-offwhite hover:text-professional-yellow hover:bg-professional-darkgrey border border-professional-midgrey/60 transition-colors"
            >
              {menuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
            </button>

            <ul className="hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = link.pageId === page;
                const href = link.label === "Contact" && page === "home" ? "#contact-me" : link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                        isActive
                          ? "bg-professional-yellow text-black font-semibold"
                          : link.highlight
                            ? "bg-professional-yellow/15 text-professional-yellow border border-professional-yellow/40 hover:bg-professional-yellow hover:text-black font-semibold"
                            : "text-professional-offwhite hover:text-professional-yellow hover:bg-professional-darkgrey/70"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <ul
            id="primary-nav-links"
            className={`${
              menuOpen ? "flex" : "hidden"
            } md:hidden flex-col gap-1 pb-4 pt-2 border-t border-professional-midgrey/40 text-base font-medium`}
          >
            {navLinks.map((link) => {
              const isActive = link.pageId === page;
              const href = link.label === "Contact" && page === "home" ? "#contact-me" : link.href;
              return (
                <li key={link.href}>
                  <a
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? "bg-professional-yellow text-black font-semibold"
                        : link.highlight
                          ? "bg-professional-yellow/15 text-professional-yellow border border-professional-yellow/40 font-semibold"
                          : "text-professional-offwhite hover:text-professional-yellow hover:bg-professional-darkgrey"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="animate-fade-in fixed bottom-5 right-5 z-40 bg-professional-darkgrey/90 text-professional-yellow p-3 rounded-full shadow-lg shadow-black/50 hover:bg-professional-yellow hover:text-black border border-professional-yellow/60 transition-colors"
        >
          <FaArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
};

NavBar.propTypes = { page: PropTypes.oneOf(PAGE_IDS) };

export default NavBar;
