import React, { useState } from 'react';
import { Header } from './components/Header';
import { SidebarWidget } from './components/SidebarWidget';
import { NewsCard } from './components/NewsCard';
import { TrendBattleWidget } from './components/TrendBattleWidget';
import { MemeTrendCard } from './components/MemeTrendCard';
import { QuickQuizCard } from './components/QuickQuizCard';
import { AnalysisOverlay } from './components/AnalysisOverlay';
import { HeroBanner } from './components/HeroBanner';
import { INITIAL_USER_STATS, MOCK_FEED } from './constants';
import { OverlayType, FeedItem } from './types';
import { Loader2 } from 'lucide-react';

function App() {
  const [userStats, setUserStats] = useState(INITIAL_USER_STATS);
  const [overlayType, setOverlayType] = useState<OverlayType>('none');
  const [feed] = useState<FeedItem[]>(MOCK_FEED);

  const handleReadArticle = (articleId: string) => {
    // Add visual feedback or logic here
    // In a real app, this would be an API call
    setUserStats(prev => {
        // Simple clamp to not exceed visually crazy numbers in PoC
        if (prev.readCount >= 20) return prev;
        
        return {
            ...prev,
            readCount: prev.readCount + 1
        };
    });
  };

  const handleBattleInteract = () => {
    setUserStats(prev => ({
      ...prev,
      // Simulate gaining XP or battle count
      level: prev.level + 0.1 
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <Header userTitle={userStats.title} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Feed (8 cols) */}
          <div className="lg:col-span-8">
            {/* Feature 1: Hero Banner for Monthly Analysis */}
            <HeroBanner onOpenOverlay={setOverlayType} />

            <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
                <h2 className="text-2xl font-black text-dvDark flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-dvRed rounded-full block"></span>
                    最新動態
                    <span className="text-sm font-normal text-gray-400 mt-1 ml-2">NEWS FEED</span>
                </h2>
                <div className="flex gap-2">
                    <button className="text-sm font-bold text-white bg-dvDark px-4 py-1.5 rounded-full">熱門</button>
                    <button className="text-sm font-bold text-gray-500 hover:bg-gray-100 px-4 py-1.5 rounded-full transition-colors">最新</button>
                </div>
            </div>
            
            <div className="flex flex-col">
              {feed.map((item) => {
                switch (item.type) {
                  case 'battle':
                    return (
                      <TrendBattleWidget 
                        key={item.id} 
                        battle={item} 
                        onInteract={handleBattleInteract} 
                      />
                    );
                  case 'meme':
                    return (
                        <MemeTrendCard key={item.id} data={item} />
                    );
                  case 'quiz':
                    return (
                        <QuickQuizCard key={item.id} data={item} />
                    );
                  case 'news':
                  default:
                    return (
                      <NewsCard 
                        key={item.id} 
                        article={item} 
                        onRead={() => handleReadArticle(item.id)} 
                      />
                    );
                }
              })}
            </div>
            
            <button className="w-full py-6 text-center text-gray-500 hover:text-dvRed font-bold text-sm bg-white rounded-xl shadow-sm border border-gray-100 mt-4 transition-all hover:shadow-md flex items-center justify-center gap-2 group">
              <Loader2 className="w-4 h-4 animate-spin group-hover:text-dvRed" />
              載入更多新聞...
            </button>
          </div>

          {/* Right Column: Sticky Sidebar (4 cols) */}
          <aside className="hidden lg:block lg:col-span-4 h-full">
             <SidebarWidget 
               stats={userStats} 
               onOpenOverlay={setOverlayType} 
             />
             
             {/* Additional Sidebar Item: Trending Keywords */}
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mt-6 sticky top-[500px]">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-gray-800">熱門關鍵字</h4>
                    <span className="text-xs text-dvRed cursor-pointer hover:underline">更多</span>
                </div>
                <div className="flex flex-wrap gap-2">
                   {['#黃仁勳', '#iPhone16', '#大巨蛋', '#必比登', '#Threads', '#颱風假', '#奧運金牌', '#AI'].map((tag, i) => (
                     <span 
                        key={tag} 
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all hover:scale-105 ${
                            i === 0 ? 'bg-dvRed text-white shadow-md shadow-red-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                        }`}
                     >
                       {tag}
                     </span>
                   ))}
                </div>
             </div>

             {/* Ad Space Placeholder */}
             <div className="mt-6 w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-xs font-mono sticky top-[700px]">
                ADVERTISEMENT
             </div>
          </aside>

        </div>
      </main>

      {/* Analysis Overlay */}
      <AnalysisOverlay 
        type={overlayType} 
        onClose={() => setOverlayType('none')} 
      />
    </div>
  );
}

export default App;