import { useState } from 'react';
import { portfolioItems, categories, type Category } from '@/data/portfolio';
import PortfolioCard from './PortfolioCard';
import VideoModal from './VideoModal';
import type { PortfolioItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
            精选作品
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            我的<span className="text-gradient">作品集</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-lg">
            涵盖商业广告、电影预告片、音乐MV与纪录片等多种类型的剪辑作品
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={cn(
                'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
                activeCategory === category.key
                  ? 'bg-gold-500 text-background shadow-lg shadow-gold-500/25'
                  : 'bg-surface text-white/70 hover:text-white hover:bg-surface-hover border border-white/10'
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <PortfolioCard
              key={item.id}
              item={item}
              index={index}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/50 text-lg">该分类暂无作品</p>
          </div>
        )}
      </div>

      {selectedItem && (
        <VideoModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </section>
  );
}
