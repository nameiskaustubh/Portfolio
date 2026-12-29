import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import './CommandPalette.css';

const commands = [
  { label: 'Home', path: '/', description: 'Introduction and selected work' },
  { label: 'Work', path: '/work', description: 'Projects and case studies' },
  { label: 'Teaching', path: '/teaching', description: 'Courses and teaching approach' },
  { label: 'Experience', path: '/experience', description: 'Professional responsibilities' },
  { label: 'Capabilities', path: '/capabilities', description: 'Skills and expertise' },
  { label: 'DSA', path: '/dsa', description: 'Data structures and algorithms' },
  { label: 'Professional Engagements', path: '/professionalengagements', description: 'Research and engagements' },
  { label: 'Contact', path: '/contact', description: 'Get in touch' },
];

export default function CommandPalette({ open, onOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return commands;
    return commands.filter(({ label, description, path }) =>
      `${label} ${description} ${path}`.toLowerCase().includes(normalizedQuery)
    );
  }, [query]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpen();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [onOpen]);

  useEffect(() => {
    if (open) {
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      inputRef.current?.focus();
    } else if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setQuery('');
  }, [open, location.pathname]);

  const openCommand = (path) => {
    onClose();
    if (path !== location.pathname) navigate(path);
  };

  return (
    <dialog
      ref={dialogRef}
      className="command-palette"
      aria-label="Portfolio command palette"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="command-palette__panel">
        <div className="command-palette__search">
          <Search size={19} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages…"
            aria-label="Search portfolio pages"
            aria-controls="command-palette-results"
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                dialogRef.current?.querySelector('.command-palette__result')?.focus();
              } else if (event.key === 'Enter' && filteredCommands[0]) {
                event.preventDefault();
                openCommand(filteredCommands[0].path);
              }
            }}
          />
          <button type="button" className="command-palette__close" onClick={onClose} aria-label="Close command palette">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="command-palette__hint">Navigate to a section</p>
        <ul className="command-palette__results" id="command-palette-results" aria-label="Portfolio pages">
          {filteredCommands.length ? filteredCommands.map(({ label, path, description }) => (
            <li key={path}>
              <button
                type="button"
                className="command-palette__result"
                onClick={() => openCommand(path)}
                aria-current={location.pathname.toLowerCase() === path ? 'page' : undefined}
              >
                <span><strong>{label}</strong><small>{description}</small></span>
                <kbd>↵</kbd>
              </button>
            </li>
          )) : (
            <li className="command-palette__empty" role="status">No matching sections.</li>
          )}
        </ul>
        <div className="command-palette__footer"><span><kbd>Esc</kbd> close</span><span><kbd>Ctrl</kbd> <kbd>K</kbd> open</span></div>
      </div>
    </dialog>
  );
}
