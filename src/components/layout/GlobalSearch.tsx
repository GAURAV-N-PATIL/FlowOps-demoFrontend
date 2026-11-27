import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { SearchResult } from '../../types/demo';
import { searchDemoData } from '../../utils/search';

interface GlobalSearchProps {
  value: string;
  onChange: (value: string) => void;
}

/** Controlled search field with a popover of matches from the local sample data. */
export function GlobalSearch({ value, onChange }: GlobalSearchProps) {
  const { approvals, selectNode } = useDemo();
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const resultsId = useId();
  const [open, setOpen] = useState(false);

  const results = useMemo(() => searchDemoData(value, approvals), [value, approvals]);
  const showResults = open && value.trim().length > 0;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!hostRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        inputRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const goToResult = (result: SearchResult) => {
    onChange('');
    setOpen(false);
    if (result.nodeId) selectNode(result.nodeId);

    if (location.pathname !== '/') {
      navigate('/', { state: { targetId: result.targetId } });
      return;
    }

    window.requestAnimationFrame(() => {
      document
        .getElementById(result.targetId)
        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const first = results[0];
    if (first) goToResult(first);
  };

  return (
    <div ref={hostRef} className="search-host">
      <form role="search" className="pill search" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="search__input"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search workflows, approvals, recommendations"
          aria-label="Search workflows, approvals and recommendations"
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
        />
        {value && (
          <button
            type="button"
            className="search__clear"
            aria-label="Clear search"
            onClick={() => {
              onChange('');
              setOpen(false);
              inputRef.current?.focus();
            }}
          >
            <X aria-hidden="true" />
          </button>
        )}
        <span className="search__well" aria-hidden="true">
          <Search />
        </span>
      </form>

      <p className="sr-only" aria-live="polite">
        {showResults ? `${results.length} sample data results` : ''}
      </p>

      {showResults && (
        <div id={resultsId} className="search-results" role="region" aria-label="Sample data search results">
          <div className="search-results__head">
            <span>{results.length > 0 ? `${results.length} matches in sample data` : 'No matches'}</span>
            <span className="search-results__hint">Esc to close</span>
          </div>
          {results.length > 0 ? (
            <ul role="list" className="search-results__list">
              {results.map((result) => (
                <li key={result.id}>
                  <button type="button" className="search-result" onClick={() => goToResult(result)}>
                    <span className="search-result__kind">{result.kind}</span>
                    <span className="search-result__title">{result.title}</span>
                    <span className="search-result__meta">{result.meta}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="search-results__empty">
              Nothing matches “{value.trim()}”. Try “refund”, “billing”, “risk” or “onboarding”.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
