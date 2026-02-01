import React, { useState, useCallback, useEffect } from 'react';
import { Person } from './types';
import { AddPersonForm } from './components/AddPersonForm';
import { PersonCard } from './components/PersonCard';
import { Button } from './components/Button';
import { ShareToast } from './components/ShareToast';
import { generateCommentary } from './services/geminiService';

const STORAGE_KEY = 'heart-counter-data';

const App: React.FC = () => {
  // Initialize state from localStorage if available
  const [people, setPeople] = useState<Person[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load data", e);
      return [];
    }
  });
  
  const [commentary, setCommentary] = useState<string>('');
  const [isCommentaryLoading, setIsCommentaryLoading] = useState(false);
  
  // Notification State
  const [notification, setNotification] = useState<{ message: string, detail: string } | null>(null);

  // Save to localStorage whenever people state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
  }, [people]);

  const addPerson = useCallback((name: string) => {
    const newPerson: Person = {
      id: crypto.randomUUID(),
      name,
      count: 0,
    };
    setPeople(prev => [...prev, newPerson]);
  }, []);

  const removePerson = useCallback((id: string) => {
    if (window.confirm("정말로 삭제하시겠습니까?")) {
      setPeople(prev => prev.filter(p => p.id !== id));
    }
  }, []);

  const handleShare = async () => {
    if (!notification) return;
    
    const shareData = {
      title: '하트 모으기',
      text: `${notification.detail}\n\n친구들과 함께 하트를 모아보세요! ❤️\n#하트모으기 #카운터`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      // Fallback for desktop or unsupported browsers
      try {
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        alert("내용이 클립보드에 복사되었습니다! 카카오톡 채팅방에 붙여넣기 하세요.");
      } catch (err) {
        alert("공유하기를 지원하지 않는 브라우저입니다.");
      }
    }
  };

  const updateCount = useCallback((id: string, delta: number) => {
    setPeople(prev => {
      const updated = prev.map(p => {
        if (p.id !== id) return p;

        const newCount = p.count + delta;
        
        // Milestone logic: Trigger notification on multiples of 10 (positive only, and only when increasing)
        if (delta > 0 && newCount > 0 && newCount % 10 === 0) {
          // Use setTimeout to allow render first, avoiding state update conflict
          setTimeout(() => {
            setNotification({
              message: `🎉 ${p.name}님이 ${newCount}개를 달성했어요!`,
              detail: `🎉 축하합니다! [${p.name}]님이 하트 ${newCount}개를 모았어요! ❤️`
            });
          }, 0);
        }

        return { ...p, count: newCount };
      });
      return updated;
    });
  }, []);

  const handleAiCommentary = async () => {
    if (people.length === 0) return;
    setIsCommentaryLoading(true);
    setCommentary('');
    const text = await generateCommentary(people);
    setCommentary(text);
    setIsCommentaryLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF0F5] via-[#F8F8FF] to-[#F0F8FF]">
      <div className="p-6 sm:p-10 max-w-6xl mx-auto">
        <header className="mb-12 text-center space-y-3">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-pink-100 shadow-sm text-pink-500 text-xs font-bold tracking-widest uppercase mb-2">
            Premium Counter
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight drop-shadow-sm">
            하트 <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">모으기</span>
          </h1>
          <p className="text-slate-400 font-medium">친구들과 함께 하트를 모아보세요</p>
        </header>

        <main>
          <AddPersonForm onAdd={addPerson} />

          {/* AI Control */}
          {people.length > 0 && (
            <div className="flex justify-center mb-8">
               <Button 
                variant="secondary" 
                onClick={handleAiCommentary}
                disabled={isCommentaryLoading}
                className="flex items-center gap-2 !rounded-full px-6 py-3 !border-pink-200 !text-pink-600 hover:!bg-pink-50 shadow-sm"
              >
                {isCommentaryLoading ? (
                   <svg className="animate-spin h-5 w-5 text-pink-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                )}
                AI 해설자 소환하기
              </Button>
            </div>
          )}

          {/* AI Commentary Section */}
          {commentary && (
            <div className="mb-10 max-w-3xl mx-auto bg-white/80 backdrop-blur rounded-[2rem] p-6 sm:p-8 shadow-[0_20px_50px_rgb(0,0,0,0.05)] border border-white animate-fade-in relative text-center">
              <div className="text-4xl absolute -top-5 left-1/2 -translate-x-1/2">🤖</div>
              <p className="text-slate-700 leading-relaxed font-medium text-lg mt-2">"{commentary}"</p>
            </div>
          )}

          {/* Grid List */}
          {people.length === 0 ? (
            <div className="text-center py-24 border-4 border-dotted border-pink-100 rounded-[2.5rem] bg-white/30">
              <div className="text-6xl mb-4 opacity-50">❤️</div>
              <p className="text-slate-400 font-medium text-lg">새로운 멤버를 추가하고 게임을 시작하세요!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {people.map(person => (
                <PersonCard 
                  key={person.id} 
                  person={person} 
                  onIncrement={updateCount}
                  onDecrement={updateCount}
                  onDelete={removePerson}
                />
              ))}
            </div>
          )}
        </main>
        
        {/* Share Notification Toast */}
        {notification && (
          <ShareToast 
            message={notification.message} 
            onClose={() => setNotification(null)}
            onShare={handleShare}
          />
        )}
      </div>
    </div>
  );
};

export default App;