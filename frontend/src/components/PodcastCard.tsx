import { Podcast } from "@/types/podcast";
import Image from "next/image";

interface PodcastCardProps {
  podcast: Podcast;
  onClick: (itunesId: number) => void;
}

export default function PodcastCard({ podcast, onClick }: PodcastCardProps) {
  const handleClick = () => {
    onClick(podcast.itunesId);
  };

  return (
    <div
      onClick={handleClick}
      className="group bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02] cursor-pointer animate-fade-in"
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
      <div className="relative w-full aspect-square bg-gray-100">
        {podcast.artworkUrl ? (
          <Image
            src={podcast.artworkUrl}
            alt={`${podcast.name} artwork`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-100 to-purple-100">
            <svg
              className="w-16 h-16 text-gray-400"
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
      <div className="p-4 space-y-1">
        <h3
          className="font-semibold text-gray-900 text-base leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors"
          title={podcast.name}
        >
          {podcast.name}
        </h3>
        <p
          className="text-sm text-gray-600 line-clamp-1"
          title={podcast.artist}
        >
          {podcast.artist}
        </p>
      </div>
    </div>
  );
}
