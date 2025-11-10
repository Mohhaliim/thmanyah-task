"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Podcast } from "@/types/podcast";
import { searchPodcasts } from "@/lib/api";
import SearchBar from "@/components/SearchBar";
import PodcastGrid from "@/components/PodcastGrid";
import LoadingState from "@/components/LoadingState";
import EmptyState from "@/components/EmptyState";
import PodcastModal from "@/components/PodcastModal";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [selectedPodcastId, setSelectedPodcastId] = useState<number | null>(
    null
  );
  const observerTarget = useRef<HTMLDivElement>(null);

  const handleSearch = useCallback(async (term: string, page: number = 1) => {
    if (!term.trim()) {
      setPodcasts([]);
      setHasSearched(false);
      setError(null);
      setCurrentPage(1);
      setHasMore(false);
      return;
    }

    // If it's page 1, show loading state, otherwise show "loading more"
    if (page === 1) {
      setIsLoading(true);
      setPodcasts([]);
    } else {
      setIsLoadingMore(true);
    }

    setError(null);
    setHasSearched(true);

    try {
      const response = await searchPodcasts(term, page, 12);

      if (page === 1) {
        setPodcasts(response.podcasts);
      } else {
        // Append new podcasts to existing ones
        setPodcasts((prev) => [...prev, ...response.podcasts]);
      }

      setTotalCount(response.total);
      setCurrentPage(response.page);
      setHasMore(response.hasMore);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      if (page === 1) {
        setPodcasts([]);
        setTotalCount(0);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }, []);

  // Debounced search on searchTerm change (reset to page 1)
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchTerm, 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchTerm, handleSearch]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // When the target element is visible and we have more items to load
        if (entries[0].isIntersecting && hasMore && !isLoadingMore && !isLoading) {
          handleSearch(searchTerm, currentPage + 1);
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoadingMore, isLoading, currentPage, searchTerm, handleSearch]);

  const renderContent = () => {
    // Loading state
    if (isLoading) {
      return <LoadingState />;
    }

    // Error state
    if (error) {
      return <EmptyState type="error" errorMessage={error} />;
    }

    // No results state
    if (hasSearched && podcasts.length === 0) {
      return <EmptyState type="no-results" searchTerm={searchTerm} />;
    }

    // Results state
    if (podcasts.length > 0) {
      return (
        <>
          <PodcastGrid
            podcasts={podcasts}
            count={totalCount}
            onPodcastClick={setSelectedPodcastId}
          />

          {/* Infinite scroll trigger element */}
          {hasMore && (
            <div ref={observerTarget} className="py-8 flex justify-center">
              {isLoadingMore && (
                <div className="flex items-center gap-2 text-foreground/60">
                  <div className="w-6 h-6 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
                  <span>Loading more podcasts...</span>
                </div>
              )}
            </div>
          )}

          {/* End of results message */}
          {!hasMore && podcasts.length > 0 && (
            <div className="py-8 text-center text-foreground/40">
              <p>You&apos;ve reached the end of the results</p>
            </div>
          )}
        </>
      );
    }

    // Initial state
    return <EmptyState type="initial" />;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Animated Background */}
      <header
        className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(180deg, hsl(245, 35%, 15%) 0%, hsl(245, 30%, 12%) 40%, hsl(240, 30%, 8%) 100%)",
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
              maskImage:
                "radial-gradient(ellipse at center, black 0%, transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 0%, transparent 70%)",
            }}
          />

          {/* Glowing Orbs - Larger and more vibrant */}
          <div className="absolute top-10 left-0 w-96 h-96 bg-neon-cyan/25 rounded-full blur-3xl animate-pulse-glow" />
          <div
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-purple/30 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/3 right-1/4 w-80 h-80 bg-neon-magenta/25 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-neon-blue/20 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1.5s" }}
          />

          {/* Floating Geometric Shapes */}
          <div className="absolute top-32 left-20 w-16 h-16 border-2 border-neon-cyan/50 rounded-full animate-float" />
          <div className="absolute top-40 right-32 w-12 h-12 border-2 border-neon-purple/50 rotate-45 animate-pulse-glow" />
          <div
            className="absolute bottom-32 left-1/4 w-20 h-20 border-2 border-neon-magenta/50 rounded-full animate-float"
            style={{ animationDelay: "1.5s" }}
          />
          <div className="absolute bottom-40 right-1/4 w-16 h-16 border-2 border-neon-blue/50 rotate-12 animate-rotate-slow" />

          {/* Decorative Lines */}
          <div className="absolute top-1/2 left-0 w-32 h-0.5 bg-linear-to-r from-transparent via-neon-cyan to-transparent" />
          <div className="absolute top-1/2 right-0 w-32 h-0.5 bg-linear-to-r from-transparent via-neon-purple to-transparent" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6">
            {/* Double-layered gradient text with glow */}
            <span className="relative inline-block">
              <span className="text-gradient">DISCOVER</span>
              <span className="absolute inset-0 text-gradient blur-md opacity-50">
                DISCOVER
              </span>
            </span>
            <br />
            <span className="relative inline-block">
              <span className="text-gradient">PODCASTS</span>
              <span className="absolute inset-0 text-gradient blur-md opacity-50">
                PODCASTS
              </span>
            </span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-12">
            Search and explore{" "}
            <span className="text-neon-cyan font-semibold">
              thousands of podcasts
            </span>{" "}
            from around the world
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              searchTerm={searchTerm}
              onSearchTermChange={setSearchTerm}
              onSearch={() => handleSearch(searchTerm)}
              isLoading={isLoading}
            />
          </div>
        </div>
      </header>

      {/* Results Section */}
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </main>

      {/* Modal */}
      {selectedPodcastId && (
        <PodcastModal
          itunesId={selectedPodcastId}
          onClose={() => setSelectedPodcastId(null)}
        />
      )}
    </div>
  );
}
