import { Podcast } from "@/types/podcast";
import PodcastCard from "./PodcastCard";

interface PodcastGridProps {
  podcasts: Podcast[];
  count?: number;
  onPodcastClick: (itunesId: number) => void;
}

export default function PodcastGrid({ podcasts, count, onPodcastClick }: PodcastGridProps) {
  return (
    <div className="w-full">
      {/* Results count */}
      {count !== undefined && (
        <div className="mb-8">
          <p className="text-foreground/60 text-sm">
            Found <span className="font-semibold text-neon-cyan">{count}</span>{" "}
            podcast{count !== 1 ? "s" : ""}
          </p>
        </div>
      )}

      {/* Grid with staggered animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {podcasts.map((podcast, index) => (
          <PodcastCard
            key={podcast.id}
            podcast={podcast}
            onClick={onPodcastClick}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
