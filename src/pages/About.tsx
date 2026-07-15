import { Briefcase, Award, Calendar, User, Video, Music, Film, Camera } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

const experiences = [
  {
    id: 1,
    title: '高级剪辑师',
    company: '某知名影视制作公司',
    period: '2022 - 至今',
    description: '负责商业广告、电影预告片及纪录片的后期剪辑工作，带领团队完成多个大型项目。',
  },
  {
    id: 2,
    title: '剪辑师',
    company: '独立影视工作室',
    period: '2019 - 2022',
    description: '参与多部独立电影、MV及品牌广告的后期制作，积累了丰富的叙事剪辑经验。',
  },
  {
    id: 3,
    title: '助理剪辑师',
    company: '传媒公司',
    period: '2017 - 2019',
    description: '协助主剪辑师完成素材整理、粗剪及后期包装工作，打下扎实的剪辑基础。',
  },
];

const skills = [
  { name: 'Premiere Pro', icon: Video, level: 95 },
  { name: 'After Effects', icon: Film, level: 85 },
  { name: 'DaVinci Resolve', icon: Camera, level: 80 },
  { name: 'Final Cut Pro', icon: Video, level: 85 },
  { name: 'Avid Media Composer', icon: Film, level: 70 },
  { name: 'Audition', icon: Music, level: 75 },
];

const awards = [
  { year: '2024', title: '最佳剪辑奖', event: '中国广告电影节' },
  { year: '2023', title: '优秀剪辑师', event: '金狮国际广告节' },
  { year: '2022', title: '新锐剪辑人', event: '北京国际短片节' },
];

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2 opacity-0 animate-fade-in-up">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-500/20">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                      <User className="w-16 h-16 text-background" />
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                  <Award className="w-10 h-10 text-gold-400" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
                关于我
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                我是<span className="text-gradient">{siteConfig.name}</span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                一名拥有8年经验的资深影视剪辑师。热爱用镜头语言讲述故事，专注于商业广告、电影预告片、音乐MV与纪录片的剪辑创作。
              </p>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                我相信优秀的剪辑不仅是技术的体现，更是情感的传递。每一次剪辑，都是对故事最完美诠释的追求。从节奏把控到情绪渲染，我致力于在每一帧中寻找最动人的瞬间。
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/yk/contact" className="btn-primary">
                  联系我
                </a>
                <a href="/yk/#portfolio" className="btn-secondary">
                  查看作品
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
              职业履历
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              工作<span className="text-gradient">经历</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 via-gold-500/50 to-transparent md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative mb-12 last:mb-0 opacity-0 animate-fade-in-up md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12 md:mr-auto' : 'md:pl-12 md:ml-auto'
                }`}
                style={{ animationDelay: `${index * 0.15 + 0.2}s` }}
              >
                <div
                  className={`absolute top-2 w-4 h-4 rounded-full bg-gold-500 border-4 border-background ${
                    index % 2 === 0 ? 'left-0 md:-right-2 md:left-auto' : 'left-0 md:-left-2'
                  } md:-translate-x-1/2`}
                />
                <div className="pl-8 md:pl-0">
                  <div className="bg-surface rounded-2xl p-6 border border-white/10 hover:border-gold-500/30 transition-colors duration-300">
                    <div className="flex items-center gap-2 text-gold-400 text-sm font-medium mb-2">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white mb-1">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-white/60 mb-3">
                      <Briefcase className="w-4 h-4" />
                      {exp.company}
                    </div>
                    <p className="text-white/70 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
              专业能力
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              剪辑<span className="text-gradient">技能</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="bg-surface rounded-2xl p-6 border border-white/10 hover:border-gold-500/30 transition-all duration-300 hover:-translate-y-1 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {skill.name}
                    </h3>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold-400 to-gold-600 transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-sm">
                    <span className="text-white/50">熟练度</span>
                    <span className="text-gold-400 font-medium">{skill.level}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
              荣誉奖项
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              获得<span className="text-gradient">荣誉</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {awards.map((award, index) => (
              <div
                key={award.year}
                className="bg-surface rounded-2xl p-6 border border-white/10 text-center hover:border-gold-500/30 transition-all duration-300 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15 + 0.2}s` }}
              >
                <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-gold-400" />
                </div>
                <div className="text-gold-400 font-bold text-2xl mb-2">{award.year}</div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">
                  {award.title}
                </h3>
                <p className="text-white/50 text-sm">{award.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
