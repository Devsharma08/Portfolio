import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Menu, X, Mail, Linkedin, Github, Globe, Code2, FileText, Search, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

interface NavbarProps {
  active: string;
  theme: 'light' | 'dark';
  onSection: (id: string) => void;
  onToggleTheme: () => void;
}

const LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'activity', label: 'Activity' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Website: Globe,
  LinkedIn: Linkedin,
  GitHub: Github,
  LeetCode: Code2,
  Email: Mail,
  Resume: FileText,
};

const SEARCH_ITEMS = [
  { id: 'home', label: 'Home', category: 'Section' },
  ...LINKS.map((link) => ({ id: link.id, label: link.label, category: 'Section' })),
  ...PORTFOLIO_DATA.projects.map((project) => ({ id: 'work', label: project.name, category: 'Project' })),
  ...PORTFOLIO_DATA.uiSamples.map((sample) => ({ id: 'work', label: sample.name, category: 'Project' })),
];

export default function Navbar({ active, theme, onSection, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const searchWasOpenRef = useRef(false);
  const socials = PORTFOLIO_DATA.socials.filter((social) => social.label !== 'Resume');
  const searchResults = SEARCH_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  ).slice(0, 8);
  const isWorkActive = active === 'work';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
        setMenuOpen(false);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
      } else if (searchOpen && event.key === 'Tab') {
        const focusable = searchDialogRef.current?.querySelectorAll<HTMLElement>('input, button');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setSearchQuery('');
      requestAnimationFrame(() => searchInputRef.current?.focus());
    } else if (searchWasOpenRef.current) {
      searchTriggerRef.current?.focus();
    }
    searchWasOpenRef.current = searchOpen;
  }, [searchOpen]);

  const selectSection = (id: string) => {
    onSection(id);
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <nav className={`navbar ${isWorkActive ? 'navbar-hidden' : ''}`} aria-label="Main navigation">
      <div className="navbar-inner">
        <button
          className="brand"
          onClick={() => selectSection('home')}
          aria-label="Go to home"
        >
          <span>Dev Sharma</span>
        </button>

        <div className="nav-links">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => selectSection(link.id)}
              className={`nav-link ${active === link.id ? 'active' : ''}`}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            ref={searchTriggerRef}
            className="search-trigger"
            onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
            aria-label="Search sections and projects"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            aria-controls="search-dialog"
          >
            <Search size={16} aria-hidden="true" />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
          <div className="nav-socials" aria-label="Social links">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={s.label === 'Website' ? 'Personal website' : s.label}
                  title={s.label}
                  className="nav-social-link"
                >
                  {Icon ? <Icon size={16} aria-hidden="true" /> : null}
                </a>
              );
            })}
          </div>
          <button
            className="mobile-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {LINKS.map((link, index) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => selectSection(link.id)}
            className={`mobile-nav-link ${active === link.id ? 'active' : ''}`}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span className="mobile-nav-number">{String(index + 1).padStart(2, '0')}</span>
            {link.label}
          </a>
        ))}
        <div className="mobile-socials">
          {socials.map((social) => {
            const Icon = SOCIAL_ICONS[social.label];
            return Icon ? (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={social.label === 'Website' ? 'Personal website' : social.label}
                tabIndex={menuOpen ? 0 : -1}
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ) : null;
          })}
        </div>
      </div>
      {searchOpen && (
        <div
          className="search-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSearchOpen(false);
          }}
        >
          <div id="search-dialog" ref={searchDialogRef} className="search-dialog" role="dialog" aria-modal="true" aria-label="Search portfolio">
            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search sections and projects..."
                aria-label="Search sections and projects"
              />
              <kbd>ESC</kbd>
            </label>
            <div className="search-results" aria-live="polite">
              {searchResults.length ? searchResults.map((item) => (
                <button
                  type="button"
                  className="search-result"
                  key={`${item.category}-${item.label}`}
                  onClick={() => selectSection(item.id)}
                >
                  <span className="search-result-icon"><Search size={15} aria-hidden="true" /></span>
                  <span className="search-result-label">{item.label}</span>
                  <small>{item.category}</small>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              )) : (
                <p className="search-empty">No matching sections or projects.</p>
              )}
            </div>
            <div className="search-hint"><span>Navigate anywhere in the portfolio</span><span>ESC to close</span></div>
          </div>
        </div>
      )}
    </nav>
  );
}
