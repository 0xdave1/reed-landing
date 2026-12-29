import React, {useCallback, useEffect, useState} from 'react';
import SearchModal from './SearchModal';
import {Search as SearchIcon} from 'lucide-react';

/** Navbar trigger registered as the `custom-search` item type. */
export default function SearchNavbarItem() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button type="button" className="search-trigger" onClick={() => setOpen(true)} aria-label="Search documentation">
        <SearchIcon size={15} aria-hidden="true" />
        <span className="search-trigger__label">Search</span>
        <kbd className="search-trigger__kbd">Ctrl K</kbd>
      </button>
      {open && <SearchModal onClose={close} />}
    </>
  );
}
