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
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      {/* Glowing orbs in corners */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-neon-cyan/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl pointer-events-none" />

      <div
        className="relative bg-card/95 backdrop-blur-2xl border border-border/50 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-linear-to-br from-neon-cyan/10 via-neon-purple/10 to-neon-magenta/10 pointer-events-none" />

        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-cyan/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neon-magenta/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
          aria-label="Close modal"
        >
          <svg
            className="w-5 h-5 text-foreground"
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
          <div className="flex items-center justify-center p-12 min-h-[400px]">
            <div className="text-center">
              <svg
                className="animate-spin h-12 w-12 text-neon-cyan mx-auto mb-4"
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
              <p className="text-foreground/60">Loading podcast details...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center p-12 min-h-[400px]">
            <div className="text-center">
              <p className="text-neon-magenta mb-4">{error}</p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-linear-to-r from-neon-cyan to-neon-blue text-background rounded-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        ) : podcast ? (
          <div className="relative overflow-y-auto max-h-[90vh]">
            {/* Two Column Layout: Image Left, Details Right */}
            <div className="flex w-full md:flex-row gap-6 p-6">
              {/* Left Column: Image and Publisher */}
              <div className="space-y-4 w-2/5">
                {/* Artwork */}
                <div className="relative group">
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
                    {podcast.artworkUrl ? (
                      <Image
                        src={podcast.artworkUrl}
                        alt={`${podcast.name} artwork`}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-magenta/20">
                        <svg
                          className="w-20 h-20 text-neon-cyan/50"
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
                  {/* Hover Border */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/50 transition-colors duration-300 pointer-events-none" />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 rounded-xl bg-linear-to-t from-background/60 to-transparent pointer-events-none" />
                </div>

                {/* Publisher Card */}
                <div className="flex items-center gap-3 px-4 py-3 bg-muted/50 backdrop-blur-sm rounded-lg border border-border/50">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-lg font-bold">
                    {podcast.artist.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Publisher</p>
                    <p className="font-medium truncate">{podcast.artist}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Details */}
              <div className="space-y-6 w-3/5">
                {/* Title with Gradient */}
                <div>
                  <h2 className="text-3xl font-bold mb-4 bg-linear-to-r from-neon-cyan via-neon-purple to-neon-magenta bg-clip-text text-transparent">
                    {podcast.name}
                  </h2>
                </div>

                {/* Stats Grid */}
                {(podcast.trackCount ||
                  podcast.primaryGenre ||
                  podcast.releaseDate) && (
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {podcast.trackCount !== undefined && (
                      <div className="p-4 rounded-lg bg-muted/50 backdrop-blur-sm border border-border/50">
                        <p className="text-xs text-muted-foreground mb-1">
                          Episodes
                        </p>
                        <p className="text-2xl font-bold text-neon-cyan">
                          {podcast.trackCount}
                        </p>
                      </div>
                    )}
                    {podcast.primaryGenre && (
                      <div className="p-4 rounded-lg bg-muted/50 backdrop-blur-sm border border-border/50">
                        <p className="text-xs text-muted-foreground mb-1">
                          Genre
                        </p>
                        <p
                          className="text-lg font-semibold truncate"
                          title={podcast.primaryGenre}
                        >
                          {podcast.primaryGenre}
                        </p>
                      </div>
                    )}
                    {podcast.releaseDate && (
                      <div className="p-4 rounded-lg bg-muted/50 backdrop-blur-sm border border-border/50">
                        <p className="text-xs text-muted-foreground mb-1">
                          Released
                        </p>
                        <p className="text-sm font-medium">
                          {new Date(podcast.releaseDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Genres */}
                {podcast.genres && podcast.genres.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Genres</h3>
                    <div className="flex flex-wrap gap-2">
                      {podcast.genres.map((genre, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-linear-to-r from-neon-cyan/20 to-neon-blue/20 border border-primary/50 hover:border-primary hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all rounded-full text-sm font-medium"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Content Advisory */}
                {podcast.contentAdvisory && (
                  <div className="p-4 rounded-lg bg-linear-to-r from-neon-green/10 to-neon-cyan/10 border border-neon-green/30">
                    <p className="text-sm">
                      <span className="font-semibold">Content Advisory:</span>{" "}
                      <span className="text-neon-green">
                        {podcast.contentAdvisory}
                      </span>
                    </p>
                  </div>
                )}

                {/* Description */}
                {podcast.description && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">About</h3>
                    <p className="text-foreground/70 leading-relaxed whitespace-pre-wrap">
                      {podcast.description}
                    </p>
                  </div>
                )}

                {/* Action Button */}
                {podcast.viewUrl && (
                  <a
                    href={podcast.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 bg-linear-to-r from-neon-cyan via-neon-blue to-neon-purple hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300 font-semibold text-base rounded-lg flex items-center justify-center text-background"
                  >
                    View on iTunes
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
