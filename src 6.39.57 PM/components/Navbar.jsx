import React, { useEffect, useState } from 'react';

const NAV_ITEMS = ['home', 'posts', 'members', 'defy', 'events'];
const LABELS = {
  home: 'Home',
  posts: 'Library',
  members: 'Team',
  defy: 'DeFy',
  events: 'Events',
};

export default function Navbar({ activePage, onNavigate }) {
  // Transparent over the hero; picks up a soft backdrop once the page scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <button className="nav-logo" onClick={() => onNavigate('home')} aria-label="BiC — home">
          BiC
        </button>
        <div className="nav-links">
          {NAV_ITEMS.map(page => (
            <button
              key={page}
              className={`nav-link ${activePage === page ? 'active' : ''}`}
              onClick={() => onNavigate(page)}
              aria-current={activePage === page ? 'page' : undefined}
            >
              {LABELS[page]}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
