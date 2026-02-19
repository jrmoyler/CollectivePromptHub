"use client";

import { useEffect, useRef, useState } from "react";
import { useFilterStore } from "@/lib/store/filters";

export function SearchBar() {
  const setSearch = useFilterStore((s) => s.setSearch);
  const currentSearch = useFilterStore((s) => s.search);
  const [localValue, setLocalValue] = useState(currentSearch);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync if filter is externally reset
  useEffect(() => {
    if (currentSearch === "") setLocalValue("");
  }, [currentSearch]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setLocalValue(val);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearch(val);
    }, 300);
  }

  function handleClear() {
    setLocalValue("");
    setSearch("");
    inputRef.current?.focus();
  }

  // Keyboard shortcut: Cmd/Ctrl + K
  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  return (
    <div className="relative w-full" role="search">
      {/* Search Icon */}
      <div
        className="absolute inset-y-0 left-3 flex items-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="w-4 h-4 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </div>

      <input
        ref={inputRef}
        type="search"
        value={localValue}
        onChange={handleChange}
        placeholder="Search prompts, tags, authors..."
        aria-label="Search prompts"
        className="input pl-10 pr-24"
        autoComplete="off"
        spellCheck={false}
      />

      {/* Right side: kbd shortcut + clear button */}
      <div className="absolute inset-y-0 right-3 flex items-center gap-2">
        {localValue ? (
          <button
            onClick={handleClear}
            aria-label="Clear search"
            className="text-slate-500 hover:text-white transition-colors duration-150 focus:outline-none"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs text-slate-600 border border-surface-border rounded font-mono">
            <span>⌘</span>K
          </kbd>
        )}
      </div>
    </div>
  );
}
