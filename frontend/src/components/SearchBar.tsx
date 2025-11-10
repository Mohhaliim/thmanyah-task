"use client";

import { FormEvent, KeyboardEvent } from "react";

interface SearchBarProps {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export default function SearchBar({
  searchTerm,
  onSearchTermChange,
  onSearch,
  isLoading,
}: SearchBarProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      onSearch();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3">
        {/* Search Input with Glass Morphism */}
        <div className="flex-1 relative group">
          {/* Search Icon on Left */}
          <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none z-10">
            <svg
              className="w-5 h-5 text-neon-cyan/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for podcasts..."
            className="
              w-full h-14 pl-14 pr-5 text-base
              glass-morphism
              border border-border rounded-2xl
              text-foreground placeholder:text-foreground/40
              focus:outline-none focus:border-neon-cyan/50 focus:ring-2 focus:ring-neon-cyan/20
              transition-all duration-300
            "
            aria-label="Search for podcasts"
          />

          {/* Loading Spinner Inside Input */}
          {isLoading && (
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="animate-spin h-5 w-5 text-neon-cyan"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Neon Gradient Search Button */}
        <button
          type="submit"
          disabled={isLoading || !searchTerm.trim()}
          className="
            px-8 h-14
            bg-linear-to-r from-neon-cyan to-neon-blue
            text-background font-semibold rounded-2xl
            hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]
            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none
            transition-all duration-300
            focus:outline-none focus:ring-2 focus:ring-neon-cyan/50
            min-w-[120px]
          "
          aria-label="Search"
        >
          Search
        </button>
      </div>
    </form>
  );
}
