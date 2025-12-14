import { FeedItem, UserStats } from './types';

export const INITIAL_USER_STATS: UserStats = {
  level: 12,
  title: "趨勢見習生",
  readCount: 5, // DEMO: Set to 5/5 to FORCE UNLOCK the Monthly Analysis immediately
  monthlyGoal: 5,
  streakDays: 4,
  badges: [
    { id: '1', name: '早鳥讀者', icon: 'Sun', unlocked: true },
    { id: '2', name: '趨勢預言家', icon: 'Zap', unlocked: false },
    { id: '3', name: '深度分析師', icon: 'BookOpen', unlocked: false },
  ]
};

export const MOCK_FEED: FeedItem[] = [
  {
    id: 'battle-1',
    type: 'battle',
    question: '🔥 本週話題對決：AI 女團 vs 元宇宙遊戲，誰會贏？',
    optionA: 'AI 女團 (NewJeans等)',
    optionB: '元宇宙遊戲',
    statsA: 68,
    statsB: 32,
    totalVotes: 24501,
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop' // Cyberpunk/Virtual Idol vibe
  },
  {
    id: 'news-1',
    type: 'news',
    category: '政治',
    title: '〈從從容容游刃有餘〉是什麼梗？王世堅金句創 2.6 萬聲量！',
    summary: '王世堅在質詢時的一句「從從容容、游刃有餘」意外爆紅，被網友改編成各種迷因與歌曲，成為本週最強社群金句。',
    // Wang Shi-jian image (Wikimedia Commons)
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Wang_Shih-chien_at_Taipei_City_Council_20221017.jpg/800px-Wang_Shih-chien_at_Taipei_City_Council_20221017.jpg',
    date: '1小時前',
    readTime: 3
  },
  {
    id: 'meme-1',
    type: 'meme',
    title: '誰是Z世代最愛的飲品？珍奶 vs 咖啡 聲量對決☕🧋',
    description: '上週咖啡派反攻成功，但珍奶迷的堅持讓聲量又爆回來🔥',
    imageA: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&q=80&w=400', // Bubble Tea
    imageB: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400', // Coffee
    viralityScore: 99
  },
  {
    id: 'news-2',
    type: 'news',
    category: '娛樂',
    title: '〈沒出息〉神曲爆紅原因一次看！歌詞戳中Z世代心聲',
    summary: '社群平台上瘋傳的〈沒出息〉神曲，以慵懶的旋律與厭世歌詞引發共鳴，短短三天累積百萬觀看。',
    imageUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?auto=format&fit=crop&q=80&w=800',
    date: '2小時前',
    readTime: 4
  },
  {
    id: 'quiz-1',
    type: 'quiz',
    question: '你覺得哪種社群平台最適合討論新聞？',
    options: ['Threads (脆)', 'Facebook', 'PTT/Dcard', 'Line 社群'],
    totalAnswered: 8302
  },
  {
    id: 'news-3',
    type: 'news',
    category: '科技',
    title: 'AI 熱度又上升多少？ChatGPT 推出新語音功能',
    summary: 'OpenAI 再次震撼科技界，新版語音模式能聽懂情緒並即時回應，網友驚呼：真的越來越像真人了。',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    date: '4小時前',
    readTime: 5
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "近期你最關注的新聞類型是？",
    options: ["政治時事 (如王世堅)", "娛樂八卦 (如AI女團)", "科技創新", "生活美食"]
  },
  {
    id: 2,
    question: "看到標題聳動的新聞，你的反應是？",
    options: ["立刻點進去", "先看留言區", "懷疑是農場文", "直接滑過"]
  },
  {
    id: 3,
    question: "你覺得哪種社群平台最適合討論新聞？",
    options: ["Threads", "Facebook", "PTT/Dcard", "Line 群組"]
  }
];