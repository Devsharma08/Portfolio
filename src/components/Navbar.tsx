import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { m } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Command,
  Folder,
  FileText,
  Github,
  Hash,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, PROJECTS_TO_DISPLAY } from '../data';

interface NavbarProps {
  active: string;
  theme: 'light' | 'dark';
  onSection: (id: string) => void;
  onToggleTheme: (x?: number, y?: number) => void;
}

interface SearchItem {
  id: string;
  label: string;
  category: string;
  action?: 'copy-email' | 'toggle-theme' | 'resume' | 'book-call';
  projectSlug?: string;
}

const LINKS = [
  { id: 'experience', label: 'Experience', num: '01' },
  { id: 'work', label: 'Work', num: '02' },
  { id: 'stack', label: 'Stack', num: '03' },
  { id: 'achievements', label: 'Activity', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
];

const PROJECT_ORDER = [...PROJECTS_TO_DISPLAY];

const SOCIALS = [
  { id: 'github', label: 'GitHub', icon: Github },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin },
] as const;

const SEARCH_ITEMS: SearchItem[] = [
  { id: 'home', label: 'Home', category: 'Section' },
  ...LINKS.map((link) => ({ id: link.id, label: link.label, category: 'Section' })),
  ...PORTFOLIO_DATA.projects
    .filter((project) => PROJECTS_TO_DISPLAY.has(project.name))
    .sort((a, b) => PROJECT_ORDER.indexOf(a.name) - PROJECT_ORDER.indexOf(b.name))
    .map((project) => ({
      id: 'work',
      label: project.name,
      category: 'Project',
      projectSlug: project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    })),
  { id: 'copy-email', label: 'Copy email', category: 'Action', action: 'copy-email' },
  { id: 'toggle-theme', label: 'Toggle theme', category: 'Action', action: 'toggle-theme' },
  { id: 'resume', label: 'Open resume', category: 'Action', action: 'resume' },
  { id: 'book-call', label: 'Book a call', category: 'Action', action: 'book-call' },
];

export default function Navbar({ active, theme, onSection, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [paletteStatus, setPaletteStatus] = useState('');
  const [showShortcutHint, setShowShortcutHint] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const searchWasOpenRef = useRef(false);
  const menuWasOpenRef = useRef(false);
  const email = PORTFOLIO_DATA.socials.find((social) => social.id === 'email')?.value;
  const searchResults = SEARCH_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const shortcutLabel = navigator.userAgent.includes('Mac') ? '⌘ K' : 'Ctrl K';

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = localStorage.getItem('portfolio-shortcut-hint') === 'seen';
      if (!alreadySeen) localStorage.setItem('portfolio-shortcut-hint', 'seen');
    } catch {
      alreadySeen = true;
    }
    if (alreadySeen) return;
    setShowShortcutHint(true);
    const timer = window.setTimeout(() => setShowShortcutHint(false), 4000);
    return () => window.clearTimeout(timer);
  }, []);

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
      } else if (menuOpen && event.key === 'Tab') {
        const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>('a, button');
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
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setSearchQuery('');
      setPaletteStatus('');
      requestAnimationFrame(() => searchInputRef.current?.focus());
    } else if (searchWasOpenRef.current) {
      searchTriggerRef.current?.focus();
    }
    searchWasOpenRef.current = searchOpen;
  }, [searchOpen]);

  useEffect(() => setActiveIndex(0), [searchQuery]);

  // Keep the highlighted result visible while moving with the arrow keys.
  useEffect(() => {
    if (!searchOpen) return;
    document.getElementById(`palette-option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, searchOpen]);

  // Lock page scroll behind the palette and the mobile menu so the list scrolls instead.
  useEffect(() => {
    if (!searchOpen && !menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [searchOpen, menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      requestAnimationFrame(() => mobileMenuRef.current?.querySelector<HTMLElement>('button, a')?.focus());
    } else if (menuWasOpenRef.current) {
      mobileTriggerRef.current?.focus();
    }
    menuWasOpenRef.current = menuOpen;
  }, [menuOpen]);

  const selectSection = (id: string) => {
    onSection(id);
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const selectSearchItem = async (item: SearchItem) => {
    if (item.projectSlug) {
      window.dispatchEvent(new CustomEvent('open-case-study', { detail: item.projectSlug }));
      setSearchOpen(false);
    } else if (item.action === 'toggle-theme') {
      onToggleTheme();
    } else if (item.action === 'resume') {
      window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
    } else if (item.action === 'book-call') {
      window.open('https://cal.com/dev-sharma-cal', '_blank', 'noopener,noreferrer');
    } else if (item.action === 'copy-email' && email) {
      try {
        await navigator.clipboard.writeText(email);
        setPaletteStatus('Email copied to clipboard.');
      } catch {
        setPaletteStatus('Could not copy the email. You can copy it from Contact.');
        return;
      }
      return;
    } else {
      selectSection(item.id);
      return;
    }
    setSearchOpen(false);
  };

  const getSocialHref = (id: string) => PORTFOLIO_DATA.socials.find((social) => social.id === id)?.href;
  const handlePaletteKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && searchResults.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % searchResults.length);
    } else if (event.key === 'ArrowUp' && searchResults.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + searchResults.length) % searchResults.length);
    } else if (event.key === 'Enter' && searchResults[activeIndex]) {
      event.preventDefault();
      void selectSearchItem(searchResults[activeIndex]);
    }
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <button className="brand" onClick={() => selectSection('home')} aria-label="Go to home">
          <span className="brand-mark" aria-hidden="true">DS</span>
          <span className="brand-name">Dev Sharma</span>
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
              {active === link.id && <m.span className="nav-active-indicator" layoutId="nav-indicator" />}
              <span><i className="nav-num">{link.num}</i>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            ref={searchTriggerRef}
            className="search-trigger"
            onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
            aria-label="Open command palette"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            aria-controls="search-dialog"
          >
            <Search size={15} aria-hidden="true" />
            <kbd>{shortcutLabel}</kbd>
          </button>
          <button
            className="theme-toggle"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              onToggleTheme(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>
          <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <button
            ref={mobileTriggerRef}
            className="mobile-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className={`burger${menuOpen ? ' open' : ''}`} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        ref={mobileMenuRef}
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu-header">
          <span className="brand-mark" aria-hidden="true">DS</span>
          <span>Navigate</span>
          <button
            className="mobile-sheet-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className="mobile-menu-links">
          {LINKS.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => selectSection(link.id)}
              className={`mobile-nav-link ${active === link.id ? 'active' : ''}`}
              style={{ '--i': index } as React.CSSProperties}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-nav-number">{String(index + 1).padStart(2, '0')}</span>
              {link.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="mobile-menu-footer">
          {SOCIALS.map(({ id, label, icon: Icon }) => {
            const href = getSocialHref(id);
            return href ? (
              <a key={id} href={href} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
                <Icon size={16} aria-hidden="true" /> {label}
              </a>
            ) : null;
          })}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
            <FileText size={16} aria-hidden="true" /> Resume
          </a>
          {email && (
            <a className="mobile-menu-email" href={`mailto:${email}`} tabIndex={menuOpen ? 0 : -1}>
              <Mail size={17} aria-hidden="true" /> Email me
            </a>
          )}
          <a className="mobile-menu-book" href="https://cal.com/dev-sharma-cal" target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1}>
            Book a call <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      {showShortcutHint && <div className="shortcut-hint" role="status">Press <kbd>{shortcutLabel}</kbd> to search</div>}

      {searchOpen && (
        <div
          className="search-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSearchOpen(false);
          }}
        >
          <div
            id="search-dialog"
            ref={searchDialogRef}
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={handlePaletteKeyDown}
                placeholder="Search, navigate, or run an action..."
                aria-label="Search sections, projects, and actions"
                aria-controls="search-results"
                aria-activedescendant={searchResults.length ? `palette-option-${activeIndex}` : undefined}
              />
              <kbd>ESC</kbd>
            </label>
            <div className="search-results" id="search-results" role="listbox" aria-label="Command results">
              {searchResults.length ? searchResults.map((item) => (
                <button
                  type="button"
                  className="search-result"
                  key={`${item.category}-${item.label}`}
                  id={`palette-option-${searchResults.indexOf(item)}`}
                  role="option"
                  aria-selected={searchResults.indexOf(item) === activeIndex}
                  onClick={() => void selectSearchItem(item)}
                  onMouseMove={() => setActiveIndex(searchResults.indexOf(item))}
                >
                  <span className="search-result-icon">
                    {item.category === 'Section' ? <Hash size={15} aria-hidden="true" /> : item.category === 'Project' ? <Folder size={15} aria-hidden="true" /> : <Command size={15} aria-hidden="true" />}
                  </span>
                  <span className="search-result-label">{item.label}</span>
                  <small>{item.category}</small>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              )              ) : (
                <p className="search-empty" role="presentation">No matching sections, projects, or actions.</p>
              )}
            </div>
            <div className="search-hint">
              <span role="status" aria-live="polite">{paletteStatus || 'Navigate anywhere in the portfolio'}</span>
              <span><ArrowDown size={12} aria-hidden="true" /> ↑↓ move · ↵ select · Esc close</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
