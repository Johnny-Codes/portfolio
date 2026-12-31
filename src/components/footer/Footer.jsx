import PropTypes from "prop-types";
import { PAGE_IDS } from "../../pages";

const Footer = ({ page = "home" }) => {
  return (
    <footer className="mt-12 py-10 bg-professional-darkgrey/90 border-t border-professional-midgrey/70">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 text-center space-y-4">
        <div className="flex items-center justify-center gap-2.5">
          <img src="/favicon.svg" alt="" width={28} height={28} className="w-7 h-7 rounded" aria-hidden="true" />
          <p className="font-display text-lg font-bold text-white">
            Paul Johns Business AI Integration &amp; Web Development
          </p>
        </div>

        <p className="text-professional-silver">
          Based in Arab, AL · Serving Marshall County, Huntsville, Cullman, Birmingham &amp; North Alabama
        </p>

        <p className="text-sm text-professional-offwhite/90 flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="tel:+12562997002" className="hover:text-professional-yellow transition-colors">
            (256) 299-7002
          </a>
          <span className="text-professional-midgrey" aria-hidden="true">·</span>
          <a href="mailto:johnspaulm@gmail.com" className="hover:text-professional-yellow transition-colors">
            johnspaulm@gmail.com
          </a>
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-professional-silver pt-1">
          <a href="/" className={`hover:text-professional-yellow transition-colors ${page === "home" ? "text-professional-yellow" : ""}`}>
            Home
          </a>
          <a href="/ai-integration/" className={`hover:text-professional-yellow transition-colors ${page === "ai-integration" ? "text-professional-yellow" : ""}`}>
            AI Integration
          </a>
          <a href="/websites/" className={`hover:text-professional-yellow transition-colors ${page === "websites" ? "text-professional-yellow" : ""}`}>
            Website Plans
          </a>
          <a href="/guides/ai-for-alabama-businesses/" className={`hover:text-professional-yellow transition-colors ${page === "ai-guide" ? "text-professional-yellow" : ""}`}>
            Practical AI Guide
          </a>
          <a href="/north-alabama/" className={`hover:text-professional-yellow transition-colors ${page === "north-alabama" ? "text-professional-yellow" : ""}`}>
            North Alabama
          </a>
        </nav>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-professional-silver">
          <a href="https://www.linkedin.com/in/pmjohns/" target="_blank" rel="noopener noreferrer" className="hover:text-professional-yellow transition-colors">
            LinkedIn
          </a>
          <a href="https://github.com/johnny-codes" target="_blank" rel="noopener noreferrer" className="hover:text-professional-yellow transition-colors">
            GitHub
          </a>
          <a href="https://www.youtube.com/@johnnysmakerspace" target="_blank" rel="noopener noreferrer" className="hover:text-professional-yellow transition-colors">
            YouTube
          </a>
          <a href="/llms.txt" className="hover:text-professional-yellow transition-colors">
            llms.txt
          </a>
        </div>

        <p className="text-xs text-professional-lightgrey pt-2">
          © 2026 Paul Johns · Business AI Integration, Workflow Automation &amp; Custom Web Development
        </p>
      </div>
    </footer>
  );
};

Footer.propTypes = { page: PropTypes.oneOf(PAGE_IDS) };

export default Footer;
