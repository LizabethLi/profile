// Public album manifest. Add only media intended for the website, with both
// language captions. Paths are relative to public/; an empty album stays honest.
export const photoAlbums = [
  {
    id: 'cats',
    title: { en: 'My cat', zh: '我家猫' },
    description: { en: 'Everyday life at home.', zh: '家里的日常。' },
    photos: [{
      src: '/assets/life/cats/cat-on-sofa.webp', width: 2000, height: 1500,
      alt: { en: 'My tabby cat resting on a yellow sofa among plush toys.', zh: '我家的虎斑猫躺在黄色沙发上，周围摆着毛绒玩具。' },
      caption: { en: 'At home, in good company', zh: '和毛绒伙伴们一起窝在家里' },
    }, {
      src: '/assets/liz-cat-avatar.jpg', width: 512, height: 512,
      alt: { en: 'A close-up of my brown tabby cat with green eyes.', zh: '我家棕色虎斑猫的近照，长着绿色眼睛。' },
      caption: { en: 'My cat, up close', zh: '我家猫的近照' },
    }, {
      type: 'video', src: '/assets/life/cats/cat-at-sunset.mp4',
      poster: '/assets/life/cats/cat-at-sunset-poster.webp', width: 560, height: 752,
      alt: { en: 'An AI-generated clip of a tabby cat by the water at sunset.', zh: 'AI 生成的虎斑猫夕阳水边短片。' },
      caption: { en: 'A cat at sunset · AI-generated', zh: '猫咪与夕阳 · AI 生成短片' },
    }],
  },
  {
    id: 'community',
    title: { en: 'Community', zh: '社区' },
    description: { en: 'People, conversations and shared ideas.', zh: '相聚、交流，分享彼此的想法。' },
    photos: [
      {
        src: '/assets/life/community/speaking.webp', width: 1600, height: 1067,
        alt: { en: 'Speaking into a microphone at a community event, wearing a ResearchAI+ T-shirt.', zh: '穿着 ResearchAI+ T 恤，在社区活动现场拿话筒发言。' },
        caption: { en: 'Sharing ideas with the community', zh: '在社区里交流、分享' },
      },
      {
        src: '/assets/life/community/embodied-ai-night.webp', width: 1600, height: 1066,
        alt: { en: 'A small group outside a bookshop holding an Embodied AI Night banner.', zh: '书店前的小组合影，大家手持 Embodied AI Night 活动旗帜。' },
        caption: { en: 'Together at Embodied AI Night', zh: 'Embodied AI Night 的相聚' },
      },
      {
        src: '/assets/life/community/llm-agent-night.webp', width: 2000, height: 1335,
        alt: { en: 'A large group photo at the LLM & Agent Night community event.', zh: 'LLM & Agent Night 社区活动的大合影。' },
        caption: { en: 'LLM & Agent Night — a room full of ideas', zh: 'LLM & Agent Night，一起聊 AI' },
      },
    ],
  },
  {
    id: 'travel',
    title: { en: 'Travel & everyday life', zh: '旅行与日常' },
    description: { en: 'Getting out and seeing somewhere new.', zh: '到别处走走，看看不同的风景。' },
    photos: [
      {
        src: '/assets/life/travel/koala-visit.webp', width: 2000, height: 1126,
        alt: { en: 'Posing beside a koala at Moonlit Sanctuary.', zh: '在 Moonlit Sanctuary 与考拉合影。' },
        caption: { en: 'Meeting a koala at Moonlit Sanctuary', zh: '在 Moonlit Sanctuary 遇见考拉' },
      },
      {
        src: '/assets/life/travel/forest-walk.webp', width: 1500, height: 2000,
        alt: { en: 'Walking with a backpack among tall trees, seen from behind.', zh: '背着背包走在高大树林中的背影。' },
        caption: { en: 'A walk among the trees', zh: '到树林里走走' },
      },
      {
        src: '/assets/life/travel/sunlit-woods.webp', width: 1252, height: 2000,
        alt: { en: 'Sunlight streaming through autumn trees, with people walking beneath them.', zh: '阳光穿过秋色树林，树下是散步的人们。' },
        caption: { en: 'Afternoon light in the woods', zh: '林间的午后阳光' },
      },
      {
        src: '/assets/life/travel/architecture-at-sunset.webp', width: 1500, height: 2000,
        alt: { en: 'A curved modern building lit by golden evening sunlight beneath a cloudy sky.', zh: '阴云下的现代曲线建筑，外墙被夕阳染成金色。' },
        caption: { en: 'Architecture in the evening light', zh: '夕照下的建筑' },
      },
      {
        src: '/assets/life/travel/autumn-canopy.webp', width: 1500, height: 2000,
        alt: { en: 'Autumn tree canopies framing blue sky and soft clouds.', zh: '秋色树冠围拢着蓝天和云朵。' },
        caption: { en: 'Looking up through autumn leaves', zh: '抬头看秋天' },
      },
    ],
  },
];

export function lifeContent(locale = 'en') {
  const language = locale === 'zh' ? 'zh' : 'en';
  return {
    label: '// BEYOND THE SCREEN',
    ...(language === 'zh' ? {
      title: '屏幕之外', description: '家里的日常、社区里的相聚、路上的风景。',
      pending: '照片整理中', empty: '照片还在整理，之后再来看看。',
      open: '打开相册', close: '关闭相册', back: '返回照片墙', original: '查看原图',
      openVideo: '打开视频', originalVideo: '打开视频文件', video: '视频',
      photoCount: '{count} 张照片', photoCountOne: '1 张照片', videoCount: '{count} 段视频', videoCountOne: '1 段视频',
      imageError: '内容暂时未能加载，可以打开原文件查看。',
    } : {
      title: 'Beyond the screen', description: 'Life at home, people in the community, and places along the way.',
      pending: 'Photos coming soon', empty: 'I’m putting these photos together. Come back soon.',
      open: 'Open album', close: 'Close album', back: 'Back to photos', original: 'View original',
      openVideo: 'Open video', originalVideo: 'Open video file', video: 'Video',
      photoCount: '{count} photos', photoCountOne: '1 photo', videoCount: '{count} videos', videoCountOne: '1 video',
      imageError: 'This item could not load. You can try opening the original file.',
    }),
    albums: photoAlbums.map(album => ({
      id: album.id, title: album.title[language], description: album.description[language],
      photos: album.photos.map(photo => ({ ...photo, alt: photo.alt[language], caption: photo.caption[language] })),
    })),
  };
}
