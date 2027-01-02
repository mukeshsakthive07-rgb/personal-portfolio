import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigation } from '../../data/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive
        ? 'text-primary'
        : 'text-text-secondary hover:text-white'
    }`;

  const mobileLinkStyle = ({ isActive }) =>
    `flex min-h-[44px] items-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'border-purple-500/60 bg-purple-500/15 text-white'
        : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-purple-500/40 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 sm:py-4">

        <Link to="/" className="font-heading text-2xl font-bold" onClick={() => setIsOpen(false)}>
          <span aria-hidden="true">M<span className="text-primary">.</span></span>
          <span className="sr-only">MUKESH Digital Portfolio home</span>
        </Link>

        <div className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-2 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={linkStyle}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-button p-2 lg:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-[#09090B]/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={mobileLinkStyle}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
