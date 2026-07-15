import { Play } from 'lucide-react';
import type { PortfolioItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
  onClick: () => void;
}

export default function PortfolioCard({ item, index, onClick }: PortfolioCardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl bg-surface cursor-pointer card-hover opacity-0 animate-fade-in-up',
        `animation-delay-[${index * 0.1 + 0.2}s]`
      )}
      style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
      onClick={onClick}
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-gold-500/90 backdrop-blur-sm flex items-center justify-center transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-lg shadow-gold-500/30">
            <Play className="w-7 h-7 text-background ml-1 fill-background" />
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-background/60 backdrop-blur-sm text-gold-400 border border-gold-500/20">
            {item.year}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="flex flex-col font-display text-xl font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-white/50 text-sm line-clamp-2 mb-4">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-white/60 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
