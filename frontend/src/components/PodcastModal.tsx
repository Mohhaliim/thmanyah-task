"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PodcastDetailed } from "@/types/podcast";
import { getPodcastDetails } from "@/lib/api";

interface PodcastModalProps {
  itunesId: number;
  onClose: () => void;
}

export default function PodcastModal({ itunesId, onClose }: PodcastModalProps) {
  const [podcast, setPodcast] = useState<PodcastDetailed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getPodcastDetails(itunesId);
        setPodcast(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load podcast details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [itunesId]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30  p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {loading ? (
          <div className="flex-1 flex items-center justify-center p-12">
            <div className="text-center">
              <svg
                className="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4"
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
              <p className="text-gray-600">Loading podcast details...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center p-12">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        ) : podcast ? (
          <>
            {/* Left Sidebar */}
            <div className="md:w-80 bg-linear-to-b from-blue-50 to-purple-50 p-8 flex flex-col items-center">
              {/* Artwork */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-lg mb-6">
                {podcast.artworkUrl ? (
                  <Image
                    src={podcast.artworkUrl}
                    alt={`${podcast.name} artwork`}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <svg
                      className="w-20 h-20 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Title and Artist */}
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
                {podcast.name}
              </h2>
              <p className="text-lg text-gray-600 text-center mb-6">
                {podcast.artist}
              </p>

              {/* Action Buttons */}
              <div className="w-full space-y-3">
                {podcast.feedUrl && (
                  <a
                    href={podcast.feedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-3 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Open RSS Feed
                  </a>
                )}
                {podcast.viewUrl && (
                  <a
                    href={podcast.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-4 py-3 bg-gray-800 text-white text-center rounded-lg hover:bg-gray-900 transition-colors font-medium"
                  >
                    View on iTunes
                  </a>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8">
              <div className="space-y-6">
                {/* Metadata */}
                {(podcast.trackCount ||
                  podcast.primaryGenre ||
                  podcast.releaseDate) && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {podcast.trackCount !== undefined && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Episodes</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {podcast.trackCount}
                        </p>
                      </div>
                    )}
                    {podcast.primaryGenre && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Genre</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {podcast.primaryGenre}
                        </p>
                      </div>
                    )}
                    {podcast.releaseDate && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Released</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {new Date(podcast.releaseDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Description */}
                {podcast.description && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      About
                    </h3>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {podcast.description}
                    </p>
                  </div>
                )}

                {/* Genres */}
                {podcast.genres && podcast.genres.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Genres
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {podcast.genres.map((genre, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Content Advisory */}
                {podcast.contentAdvisory && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm font-medium text-yellow-800">
                      Content Advisory: {podcast.contentAdvisory}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
