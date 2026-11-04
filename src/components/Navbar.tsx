import React from "react";
import { Link } from "react-router";

export const Navbar: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo: KS (Scroll to top) */}
        <Link
          to="/"
          onClick={handleScrollToTop}
          className="flex items-center group cursor-pointer"
          title="Scroll to Top"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold tracking-wider shadow-xs group-hover:bg-indigo-600 transition-colors text-sm">
            KS
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href={`${import.meta.env.BASE_URL}#projects`} className="hover:text-indigo-600 transition-colors">
            Projects
          </a>
          <a href={`${import.meta.env.BASE_URL}#skills`} className="hover:text-indigo-600 transition-colors">
            Skills
          </a>
          <a href={`${import.meta.env.BASE_URL}#contact`} className="hover:text-indigo-600 transition-colors">
            Contact
          </a>
        </nav>

        {/* Right Action: GitHub Vector Icon */}
        <div className="flex items-center gap-2 text-slate-700">
          <a
            href="https://github.com/khsuzan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 transition-colors p-1.5"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
};
