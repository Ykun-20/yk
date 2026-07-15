import { Film, Heart } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <Film className="w-4 h-4 text-background" />
            </div>
            <span className="font-display text-lg font-semibold text-white">
              {siteConfig.name}
            </span>
          </div>

          <div className="flex items-center gap-1 text-white/50 text-sm">
            <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-1 text-white/50 text-sm">
            <span>Crafted with</span>
            <Heart className="w-4 h-4 text-gold-500 fill-gold-500" />
            <span>and passion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
