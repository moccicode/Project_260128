
import React, { useState } from 'react';
import { UserInput } from '../types';

interface InputFormProps {
  onSubmit: (input: UserInput) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [articleText, setArticleText] = useState('');
  const [target, setTarget] = useState('');
  const [tone, setTone] = useState('');
  const [platform, setPlatform] = useState('');
  const [constraints, setConstraints] = useState('');

  const charCount = articleText.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !articleText || charCount < 50) return;
    onSubmit({ url, articleText, target, tone, platform, constraints });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">기사 URL (필수)</label>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="기사 링크를 입력하세요"
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-slate-500"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">타겟 독자</label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="예: 20대 직장인"
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-slate-500"
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-bold text-slate-800">기사 본문 (필수)</label>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{charCount.toLocaleString()}자 입력됨</span>
        </div>
        <textarea
          required
          value={articleText}
          onChange={(e) => setArticleText(e.target.value)}
          placeholder="이곳에 기사 내용을 붙여넣으세요. 글자가 흰색으로 표시됩니다."
          className="w-full h-64 px-4 py-4 rounded-2xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none custom-scrollbar text-base text-white font-medium leading-relaxed placeholder-slate-500"
        />
        <p className="mt-2 text-[11px] text-slate-400 font-medium">※ 입력된 본문 텍스트를 최우선으로 분석하여 퀴즈와 인터랙션을 설계합니다.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">톤앤매너</label>
          <input
            type="text"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">플랫폼</label>
          <input
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">추가 제약</label>
          <input
            type="text"
            value={constraints}
            onChange={(e) => setConstraints(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg bg-slate-900 border border-slate-700 text-white outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !url || charCount < 50}
        className={`w-full py-5 rounded-2xl text-white font-black text-xl shadow-2xl transform transition-all active:scale-95 ${
          isLoading || charCount < 50 
            ? 'bg-slate-300 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-200'
        }`}
      >
        {isLoading ? 'AI가 기사를 정밀 분석 중입니다...' : '인터랙티브 분석 시작하기'}
      </button>
    </form>
  );
};

export default InputForm;
