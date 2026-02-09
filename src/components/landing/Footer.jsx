/**
 * Footer.jsx
 * ==========
 * Credits, links, and legal information
 */

import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-16">
        {/* THREE COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* STUDIO INFO */}
          <div>
            <h3 className="font-[fontOne] text-2xl text-red-600 mb-4">
              KAGE
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A game of shadows and silence. Experience the legend.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Press Kit
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Media
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* CREDITS */}
          <div>
            <h4 className="font-bold text-white mb-4">Credits</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Game Development</li>
              <li>Art & Design</li>
              <li>Music & Sound</li>
              <li>Story & Narrative</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-800 py-8">
          {/* LEGAL LINKS */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm mb-4">
            <p>© {currentYear} KAGE. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-red-600 transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-red-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

          {/* ATTRIBUTION */}
          <p className="text-gray-600 text-xs text-center">
            Crafted with passion. Presented to the world.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
