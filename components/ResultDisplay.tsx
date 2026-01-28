
import React, { useState } from 'react';
import { AnalysisResult } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'quiz' | 'factcheck' | 'media' | 'preview'>('overview');
  const [selectedImgConcept, setSelectedImgConcept] = useState<number>(0);

  const safeRender = (val: any) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) return val.join(', ');
    return JSON.stringify(val);
  };

  const renderOverview = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <span className="px-4 py-1.5 bg-blue-600 rounded-full text-[11px] font-black uppercase tracking-[0.2em]">AI Article Hook</span>
            <div className="flex gap-3">
               <span className="text-xs font-bold text-slate-400">{result.metaInfo?.media} | {result.metaInfo?.date}</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-black leading-tight mb-10 drop-shadow-xl">
            "{safeRender(result.hook)}"
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             <div className="bg-white/10 p-5 rounded-3xl backdrop-blur-md border border-white/10">
                <p className="text-[10px] text-white/50 font-black uppercase mb-2 tracking-widest">주요 키워드</p>
                <p className="text-sm font-bold text-blue-400">#{result.metaInfo?.keywords?.[0]}</p>
             </div>
             <div className="bg-white/10 p-5 rounded-3xl backdrop-blur-md border border-white/10">
                <p className="text-[10px] text-white/50 font-black uppercase mb-2 tracking-widest">분류</p>
                <p className="text-sm font-bold">{safeRender(result.analysis?.category)}</p>
             </div>
             <div className="bg-white/10 p-5 rounded-3xl backdrop-blur-md border border-white/10 col-span-2">
                <p className="text-[10px] text-white/50 font-black uppercase mb-2 tracking-widest">몰입 포인트</p>
                <p className="text-sm font-bold truncate">{safeRender(result.analysis?.immersionPoint)}</p>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
         <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-7 bg-blue-600 rounded-full"></span> 3단계 핵심 요약
                </h3>
                <div className="space-y-8">
                   <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
                      <p className="text-base text-blue-900 font-black leading-relaxed">
                        {safeRender(result.summary?.short)}
                      </p>
                   </div>
                   <ul className="space-y-5">
                      {result.summary?.bullets?.map((b, i) => (
                        <li key={i} className="flex gap-4 text-sm text-slate-700 font-bold items-start group">
                           <span className="w-6 h-6 flex-shrink-0 bg-slate-900 text-white rounded-xl flex items-center justify-center text-[10px] font-black group-hover:scale-110 transition-transform">0{i+1}</span>
                           <span className="pt-0.5">{safeRender(b)}</span>
                        </li>
                      ))}
                   </ul>
                </div>
            </div>
         </div>
         <div className="lg:col-span-3">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm h-full">
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-7 bg-indigo-600 rounded-full"></span> 심층 분석 리포트
                </h3>
                <div className="bg-slate-50 p-8 rounded-[2rem] h-[calc(100%-80px)] overflow-y-auto custom-scrollbar text-base text-slate-700 leading-[1.8] font-medium whitespace-pre-wrap border border-slate-100 italic">
                   {safeRender(result.summary?.deep)}
                </div>
            </div>
         </div>
      </div>
    </div>
  );

  const renderQuiz = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm text-center">
        <div className="w-24 h-24 bg-amber-100 text-amber-600 rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-8 shadow-inner shadow-amber-200/50">🎮</div>
        <h3 className="text-3xl font-black text-slate-900 mb-4">기사 마스터 퀴즈</h3>
        <p className="text-slate-500 font-bold mb-12">분석된 기사 본문을 기반으로 생성된 퀴즈입니다.</p>

        <div className="space-y-12 text-left max-w-3xl mx-auto">
           {result.resourcePackage?.engagementQuestions?.map((q, qIdx) => (
             <div key={qIdx} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 transition-all">
                <p className="font-black text-xl text-slate-900 flex gap-4 mb-8">
                  <span className="text-blue-600 bg-blue-100 px-3 py-1 rounded-2xl h-fit">Q{qIdx+1}</span>
                  <span className="pt-1">{safeRender(q.question)}</span>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {q.options?.map((opt, oIdx) => (
                     <button 
                       key={oIdx}
                       onClick={() => alert(opt === q.answer ? `✅ 정답입니다!\n\n${q.explanation}` : `❌ 틀렸습니다.\n정답은: ${q.answer}`)}
                       className="p-5 bg-white hover:bg-blue-600 hover:text-white border border-slate-200 rounded-2xl text-sm font-black text-slate-700 transition-all text-left shadow-sm active:scale-95"
                     >
                       {safeRender(opt)}
                     </button>
                   ))}
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  const renderFactCheck = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center font-black">✔</div>
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">검증된 사실 (FACT)</h3>
            </div>
            <div className="space-y-4">
               {result.factVsInference?.fact?.map((f, i) => (
                 <div key={i} className="p-5 bg-emerald-50 rounded-2xl border border-emerald-100 text-sm font-bold text-emerald-900 leading-relaxed">
                   • {safeRender(f)}
                 </div>
               ))}
            </div>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center font-black">?</div>
               <h3 className="text-2xl font-black text-slate-900 tracking-tight">분석적 추론 (INFERENCE)</h3>
            </div>
            <div className="space-y-4">
               {result.factVsInference?.inference?.map((inf, i) => (
                 <div key={i} className="p-5 bg-amber-50 rounded-2xl border border-amber-100 text-sm font-bold text-amber-900 leading-relaxed">
                   • {safeRender(inf)}
                 </div>
               ))}
            </div>
         </div>
      </div>
      
      <div className="bg-slate-900 p-10 rounded-[3rem] text-white">
          <h3 className="text-xl font-black mb-8 text-blue-400">Article Evidence Snippets</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {result.evidenceSnippets?.map((s, i) => (
               <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/10 text-[11px] text-slate-400 italic leading-relaxed">
                 "{safeRender(s)}"
               </div>
             ))}
          </div>
      </div>
    </div>
  );

  const renderMedia = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
               <h3 className="text-lg font-black text-slate-900 mb-6">Quick Links</h3>
               <div className="space-y-3">
                  <a 
                    href={result.metaInfo?.originalUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center justify-between p-5 bg-slate-900 text-white rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform"
                  >
                    <span>원문 기사 바로보기</span>
                    <span className="text-xs opacity-50">↗</span>
                  </a>
                  <a 
                    href={result.resourcePackage?.youtubeSearchUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center justify-between p-5 bg-red-600 text-white rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform"
                  >
                    <span>유튜브 관련 영상 검색</span>
                    <span className="text-xs opacity-50">↗</span>
                  </a>
               </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Short-form Copy</p>
               <div className="space-y-2">
                  {result.resourcePackage?.shortformTitles?.slice(0, 3).map((t, i) => (
                    <div key={i} className="p-3 bg-white rounded-xl border border-slate-200 text-xs font-bold text-slate-600">
                      {safeRender(t)}
                    </div>
                  ))}
               </div>
            </div>
         </div>
         <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8">Image Concept Visualization</h3>
            <div className="flex gap-2 mb-8 overflow-x-auto pb-2 custom-scrollbar">
               {['Thumbnail', 'Scene 1', 'Scene 2'].map((label, idx) => (
                 <button
                   key={idx}
                   onClick={() => setSelectedImgConcept(idx)}
                   className={`px-6 py-3 rounded-2xl font-black text-xs whitespace-nowrap transition-all ${
                     selectedImgConcept === idx ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                   }`}
                 >
                   {label}
                 </button>
               ))}
            </div>
            <div className="bg-slate-900 p-8 rounded-[2rem] min-h-[300px] flex flex-col justify-center border-4 border-slate-800">
               <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🎨</div>
                  <p className="text-blue-400 text-xs font-black uppercase tracking-widest mb-2">Prompt Design</p>
               </div>
               <p className="text-white text-sm font-mono italic leading-relaxed text-center">
                  "{selectedImgConcept === 0 ? safeRender(result.resourcePackage?.imagePrompts?.thumbnail) :
                    selectedImgConcept === 1 ? safeRender(result.resourcePackage?.imagePrompts?.scene1) :
                    safeRender(result.resourcePackage?.imagePrompts?.scene2)}"
               </p>
               <div className="mt-10 flex justify-center">
                  <button className="px-6 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black text-white/50 border border-white/10 uppercase tracking-tighter">
                    Copy Prompt to Clipboard
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
         <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-4">
              <span className="w-4 h-12 bg-blue-600 rounded-full"></span>
              Content Intelligence
            </h1>
            <p className="text-slate-500 font-bold mt-2 ml-8">AI가 정밀 분석한 기사 마스터 리포트입니다.</p>
         </div>
         <button onClick={onReset} className="px-10 py-4 bg-white border border-slate-200 rounded-[1.5rem] font-black text-slate-700 hover:bg-slate-50 shadow-xl shadow-slate-200/50 transition-all active:scale-95 flex items-center gap-3">
           <span className="text-xl">↺</span> 새로운 기사 분석
         </button>
      </div>

      <div className="flex gap-2 mb-12 bg-slate-100 p-2.5 rounded-[2rem] overflow-x-auto custom-scrollbar">
         {[
           { id: 'overview', label: '종합 요약', icon: '📝' },
           { id: 'quiz', label: '퀴즈 챌린지', icon: '🎮' },
           { id: 'factcheck', label: '팩트 검증', icon: '⚖️' },
           { id: 'media', label: '미디어 & 링크', icon: '🎬' },
           { id: 'preview', label: '웹 미리보기', icon: '⚡' },
         ].map(tab => (
           <button
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`flex items-center gap-3 px-10 py-5 rounded-[1.5rem] font-black text-sm whitespace-nowrap transition-all flex-1 ${
               activeTab === tab.id ? 'bg-white text-slate-900 shadow-2xl scale-[1.03]' : 'text-slate-400 hover:bg-white/50'
             }`}
           >
             <span className="text-xl">{tab.icon}</span> {tab.label}
           </button>
         ))}
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'quiz' && renderQuiz()}
        {activeTab === 'factcheck' && renderFactCheck()}
        {activeTab === 'media' && renderMedia()}
        {activeTab === 'preview' && (
           <div className="h-[850px] border-4 border-slate-100 rounded-[3rem] overflow-hidden bg-white shadow-2xl relative">
              <div className="absolute top-0 inset-x-0 h-10 bg-slate-50 border-b border-slate-100 flex items-center justify-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                 <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                 <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                 <span className="ml-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">interactive_preview.html</span>
              </div>
              <iframe srcDoc={result.htmlCode} className="w-full h-full pt-10" title="Experience Preview" />
           </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
