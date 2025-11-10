interface EmptyStateProps {
  type: 'initial' | 'no-results' | 'error';
  searchTerm?: string;
  errorMessage?: string;
}

export default function EmptyState({ type, searchTerm, errorMessage }: EmptyStateProps) {
  const renderContent = () => {
    switch (type) {
      case 'initial':
        return (
          <>
            <svg
              className="w-24 h-24 text-neon-cyan/50 mx-auto mb-6 animate-pulse-glow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="text-2xl font-heading font-bold text-neon-cyan mb-3">
              Start Searching for Podcasts
            </h3>
            <p className="text-foreground/60 text-center max-w-md">
              Enter a podcast name, artist, or topic in the search bar above to discover amazing podcasts
            </p>
            <p className="text-sm text-foreground/40 mt-4">
              Try: <span className="text-neon-purple">فنجان</span>, <span className="text-neon-magenta">Joe Rogan</span>, <span className="text-neon-blue">NPR</span>, <span className="text-neon-cyan">TED Talks</span>
            </p>
          </>
        );

      case 'no-results':
        return (
          <>
            <svg
              className="w-24 h-24 text-neon-purple/50 mx-auto mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
              No Podcasts Found
            </h3>
            <p className="text-foreground/60 text-center max-w-md">
              No podcasts found for <span className="font-semibold text-neon-cyan">&quot;{searchTerm}&quot;</span>.
              Try a different search term.
            </p>
            <p className="text-sm text-foreground/40 mt-4">
              Make sure your search term is spelled correctly or try using different keywords
            </p>
          </>
        );

      case 'error':
        return (
          <>
            <svg
              className="w-24 h-24 text-neon-magenta/50 mx-auto mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
              Oops! Something Went Wrong
            </h3>
            <p className="text-foreground/60 text-center max-w-md">
              {errorMessage || 'Unable to fetch podcasts. Please try again.'}
            </p>
            <p className="text-sm text-foreground/40 mt-4">
              Check your internet connection or try again in a few moments
            </p>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 animate-fade-in">
      {renderContent()}
    </div>
  );
}
