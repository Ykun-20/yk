import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

const contactItems = [
  {
    icon: Mail,
    label: '邮箱',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    description: '随时发送邮件与我取得联系',
  },
  {
    icon: Phone,
    label: '电话',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    description: '工作日 9:00 - 18:00 随时接听',
  },
  {
    icon: MapPin,
    label: '地址',
    value: siteConfig.location,
    href: '#',
    description: '欢迎线下沟通与合作洽谈',
  },
];

export default function Contact() {
  return (
    <div className="pt-24 pb-20 min-h-screen flex flex-col">
      <section className="py-16 flex-1">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
              联系方式
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              与我<span className="text-gradient">取得联系</span>
            </h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg">
              如果您有项目合作意向或任何问题，欢迎通过以下方式与我联系，我会尽快回复您。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="group bg-surface rounded-2xl p-8 border border-white/10 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/10 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15 + 0.2}s` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-gold-400" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {item.label}
                  </h3>
                  <p className="text-gold-400 font-medium mb-3 break-all">
                    {item.value}
                  </p>
                  <p className="text-white/50 text-sm">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>

          <div className="max-w-2xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="bg-surface rounded-3xl p-8 md:p-10 border border-white/10">
              <div className="text-center mb-8">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                  发送消息
                </h2>
                <p className="text-white/60">
                  填写下方信息，我会尽快与您联系
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const subject = encodeURIComponent('网站合作咨询');
                  const body = encodeURIComponent(
                    `姓名：${(e.currentTarget.elements.namedItem('name') as HTMLInputElement).value}\n\n消息：${(e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement).value}`
                  );
                  window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
                }}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    您的姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="请输入您的姓名"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50 transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    您的留言
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="请描述您的项目需求或留言..."
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50 transition-all duration-300 resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  <Send className="w-5 h-5" />
                  发送消息
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
