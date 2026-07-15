import { ArrowDown, Play } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Hero() {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,_#0f0f0f_70%)]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>

      <div className="container relative z-10 text-center">
        <div className="opacity-0 animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 text-sm font-medium mb-8">
            <Play className="w-4 h-4 fill-gold-400" />
            专业影视剪辑师
          </span>
        </div>

        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          <span className="text-white">你好，我是</span>
          <br />
          <span className="text-gradient">{siteConfig.name}</span>
        </h1>

        <p
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 leading-relaxed mb-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          {siteConfig.description}
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          <button onClick={scrollToPortfolio} className="btn-primary">
            查看作品
            <ArrowDown className="w-5 h-5" />
          </button>
          <a href="/yk/contact" className="btn-secondary">
            联系我
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-widest">向下滚动</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-gold-500 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
