import React, { useState } from 'react';
import { Button } from './Button';
import { suggestName } from '../services/geminiService';

interface AddPersonFormProps {
  onAdd: (name: string) => void;
}

export const AddPersonForm: React.FC<AddPersonFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
    }
  };

  const handleAiSuggest = async () => {
    setLoadingAi(true);
    const suggested = await suggestName();
    setName(suggested);
    setLoadingAi(false);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-white mb-10 max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative group">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="새로운 멤버 이름"
            className="w-full px-6 py-4 rounded-2xl border-2 border-transparent bg-slate-50 focus:bg-white focus:border-pink-300 focus:ring-4 focus:ring-pink-100 outline-none transition-all pr-12 text-lg placeholder:text-slate-400 text-slate-700 shadow-inner"
            disabled={loadingAi}
          />
          <button
            type="button"
            onClick={handleAiSuggest}
            disabled={loadingAi}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-pink-400 hover:bg-pink-50 rounded-xl transition-colors"
            title="AI 이름 추천"
          >
            {loadingAi ? (
              <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                <path d="M9 13h6" />
                <path d="M12 10v6" />
              </svg>
            )}
          </button>
        </div>
        <Button type="submit" size="lg" disabled={!name.trim() || loadingAi} className="whitespace-nowrap shadow-lg shadow-pink-500/20">
          추가
        </Button>
      </form>
    </div>
  );
};