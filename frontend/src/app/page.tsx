"use client";

import { useState, useEffect, useCallback } from "react";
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
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [selectedPodcastId, setSelectedPodcastId] = useState<number | null>(
    null
  );

  const handleSearch = useCallback(async (term: string) => {
    if (!term.trim()) {
      setPodcasts([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await searchPodcasts(term);
      setPodcasts(response.podcasts);
      setTotalCount(response.count);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setPodcasts([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchTerm);
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchTerm, handleSearch]);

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
        <PodcastGrid
          podcasts={podcasts}
          count={totalCount}
          onPodcastClick={setSelectedPodcastId}
        />
      );
    }

    // Initial state
    return <EmptyState type="initial" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <header className="bg-white border-b border-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Discover Podcasts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Search and explore thousands of podcasts from around the world
          </p>
        </div>
      </header>

      {/* Search Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <SearchBar
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            onSearch={() => handleSearch(searchTerm)}
            isLoading={isLoading}
          />
        </div>
      </section>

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
