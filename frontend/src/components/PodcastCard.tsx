import { Podcast } from "@/types/podcast";
import Image from "next/image";

interface PodcastCardProps {
  podcast: Podcast;
  onClick: (itunesId: number) => void;
  index?: number;
}

export default function PodcastCard({
  podcast,
  onClick,
  index = 0,
}: PodcastCardProps) {
  const handleClick = () => {
    onClick(podcast.itunesId);
  };

  return (
    <div
      onClick={handleClick}
      className="
        group relative
        glass-morphism
        border border-border rounded-2xl
        overflow-hidden
        transition-all duration-300 ease-in-out
        hover:-translate-y-2 hover:border-neon-cyan/50
        hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]
        cursor-pointer
        animate-slide-up
      "
      style={{ animationDelay: `${index * 0.05}s` }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`View details for ${podcast.name} by ${podcast.artist}`}
    >
      {/* Artwork */}
      <div className="relative w-full aspect-square bg-card overflow-hidden">
        {podcast.artworkUrl ? (
          <>
            <Image
              src={podcast.artworkUrl}
              alt={`${podcast.name} artwork`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-magenta/20">
            <svg
              className="w-16 h-16 text-neon-cyan/50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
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

      {/* Content */}
      <div className="p-4 space-y-1 relative z-10">
        <h3
          className="font-semibold text-foreground text-base leading-tight line-clamp-2 group-hover:text-neon-cyan transition-colors"
          title={podcast.name}
        >
          {podcast.name}
        </h3>
        <p
          className="text-sm text-foreground/60 line-clamp-1"
          title={podcast.artist}
        >
          {podcast.artist}
        </p>
      </div>
    </div>
  );
}
