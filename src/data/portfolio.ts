export type VideoType = 'direct' | 'youtube' | 'bilibili' | 'vimeo' | '123pan';
export type Category = 'commercial' | 'film' | 'music' | 'documentary';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Category;
  description: string;
  videoUrl: string;
  videoType: VideoType;
  thumbnail: string;
  tags: string[];
  year: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  email: string;
  phone: string;
  location: string;
}

export const siteConfig: SiteConfig = {
  name: '杨坤',
  description: '资深影视剪辑师，专注于商业广告、电影预告片、音乐MV与纪录片剪辑，用光影讲述动人故事。',
  email: '19839423834@163.com',
  phone: '19839423834',
  location: '河南省',
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: '爹别贪了！我哥爬龙床我散财爹红',
    category: 'commercial',
    description: '古装短剧剪辑，通过紧凑的节奏和情绪把控，呈现精彩的宫廷斗争故事。',
    videoUrl: 'https://yk-9527-1454067391.cos.ap-guangzhou.myqcloud.com/%E4%BD%9C%E5%93%81/%E7%9F%AD%E5%89%A7/%E7%88%B9%E5%88%AB%E8%B4%AA%E4%BA%86%EF%BC%81%E6%88%91%E5%93%A5%E7%88%AC%E9%BE%99%E5%BA%8A%E6%88%91%E6%95%A3%E8%B4%A2%E7%88%86%E7%BA%A2/%E7%88%B9%E5%88%AB%E8%B4%AA%E4%BA%86%EF%BC%81%E6%88%91%E5%93%A5%E7%88%AC%E9%BE%99%E5%BA%8A%E6%88%91%E6%95%A3%E8%B4%A2%E7%88%86%E7%BA%A2.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&q=80',
    tags: ['短剧', '古装', '剧情'],
    year: '2024',
  },
  {
    id: '2',
    title: '修真',
    category: 'film',
    description: '修真题材短视频剪辑，通过节奏把控与情绪渲染，呈现精彩的玄幻修仙世界。',
    videoUrl: 'https://yk-9527-1454067391.cos.ap-guangzhou.myqcloud.com/%E4%BD%9C%E5%93%81/%E8%A7%86%E9%A2%91/%E4%BF%AE%E7%9C%9F/%E4%BF%AE%E7%9C%9F.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    tags: ['玄幻', '修真', '短视频'],
    year: '2024',
  },
  {
    id: '3',
    title: '雨中倒影',
    category: 'music',
    description: '雨中倒影主题视频，将雨天的唯美意境转化为视觉语言，打造独特的视听体验。',
    videoUrl: 'https://yk-9527-1454067391.cos.ap-guangzhou.myqcloud.com/%E4%BD%9C%E5%93%81/%E8%A7%86%E9%A2%91/%E9%9B%A8%E4%B8%AD%E5%80%92%E5%BD%B1/%E9%9B%A8%E4%B8%AD%E5%80%92%E5%BD%B1.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
    tags: ['唯美', '意境', '雨中'],
    year: '2023',
  },
  {
    id: '4',
    title: '跳舞片段',
    category: 'documentary',
    description: '舞蹈视频剪辑，记录舞者精彩瞬间，用镜头展现舞蹈的力量与美感。',
    videoUrl: 'https://yk-9527-1454067391.cos.ap-guangzhou.myqcloud.com/%E4%BD%9C%E5%93%81/%E8%A7%86%E9%A2%91/%E8%B7%B3%E8%88%9E/%E8%B7%B3%E8%88%9E%E7%89%87%E6%AE%B52.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    tags: ['舞蹈', '艺术', '纪实'],
    year: '2023',
  },
  {
    id: '5',
    title: '修真（二）',
    category: 'commercial',
    description: '修真题材短视频第二部，延续精彩的玄幻修仙剧情，打造震撼视觉效果。',
    videoUrl: 'https://yk-9527-1454067391.cos.ap-guangzhou.myqcloud.com/%E4%BD%9C%E5%93%81/%E8%A7%86%E9%A2%91/%E4%BF%AE%E7%9C%9F/%E4%BF%AE%E7%9C%9F.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=80',
    tags: ['玄幻', '修真', '短视频'],
    year: '2024',
  },
  {
    id: '6',
    title: '微电影作品',
    category: 'film',
    description: '独立微电影后期制作，从粗剪到精修，完整呈现导演的创作意图与故事内核。',
    videoUrl: 'https://example.cos.ap-beijing.myqcloud.com/video/demo6.mp4',
    videoType: 'direct',
    thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80',
    tags: ['微电影', '独立电影', '叙事'],
    year: '2023',
  },
];

export const categories: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'commercial', label: '商业广告' },
  { key: 'film', label: '电影' },
  { key: 'music', label: '音乐MV' },
  { key: 'documentary', label: '纪录片' },
];
