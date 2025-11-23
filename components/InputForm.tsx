import React, { useState, useEffect } from 'react';
import { OBSTACLES_BY_DIFFICULTY, STYLE_PRESETS, DIFFICULTY_LEVELS } from '../types';

interface InputFormProps {
  onSubmit: (obstacle: string, style: string, difficulty: string) => void;
  isLoading: boolean;
}

const getStyleIcon = (styleName: string) => {
  const iconClass = "h-6 w-6 mb-3 text-spartan-rose opacity-80 group-hover:text-white group-hover:opacity-100 transition-all duration-300";
  
  if (styleName.includes("野性")) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    );
  }
  if (styleName.includes("优雅")) {
     return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }
  if (styleName.includes("释然")) {
     return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }
  if (styleName.includes("战斗")) {
     return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    );
  }
  if (styleName.includes("团队")) {
     return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    );
  }
  if (styleName.includes("耐力")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
     </svg>
   );
 }
 if (styleName.includes("爆发")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
     </svg>
   );
 }
 if (styleName.includes("策略")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
     </svg>
   );
 }
 if (styleName.includes("电影")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
     </svg>
   );
 }
 if (styleName.includes("怒吼")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
     </svg>
   );
 }
 if (styleName.includes("灵动")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
     </svg>
   );
 }
 if (styleName.includes("原始")) {
    return (
     <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
     </svg>
   );
 }
  return (
      <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
  );
};

const LoadingFlame = () => (
    <div className="relative w-5 h-5">
        <svg className="w-5 h-5 text-white animate-pulse" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2c-4.4 0-8 3.6-8 8 0 5.4 4.4 8 8 12 3.6-4 8-6.6 8-12 0-4.4-3.6-8-8-8zm0 18c-2.6-2.8-6-4.8-6-10 0-3.3 2.7-6 6-6s6 2.7 6 6c0 5.2-3.4 7.2-6 10z" opacity="0.4"/>
            <path d="M12 7c-2.8 0-5 2.2-5 5 0 3.5 2.5 5 5 9 2.5-4 5-5.5 5-9 0-2.8-2.2-5-5-5z" />
        </svg>
    </div>
)

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [obstacle, setObstacle] = useState('');
  const [style, setStyle] = useState(STYLE_PRESETS[0]);
  const [customStyle, setCustomStyle] = useState('');
  const [difficulty, setDifficulty] = useState(DIFFICULTY_LEVELS[0]);

  // Automatically clear obstacle when difficulty changes to prevent invalid selections
  useEffect(() => {
    setObstacle('');
  }, [difficulty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalStyle = customStyle.trim() ? customStyle : style;
    if (obstacle.trim()) {
      onSubmit(obstacle, finalStyle, difficulty);
    }
  };

  const formatStyleName = (name: string) => {
      const parts = name.split('(');
      return {
          zh: parts[0].trim(),
          en: parts[1] ? parts[1].replace(')', '').trim() : ''
      }
  }
  
  const formatDifficulty = (name: string) => {
      const parts = name.split('(');
      return {
          en: parts[0].trim(),
          zh: parts[1] ? parts[1].replace(')', '').trim() : ''
      }
  }

  const availableObstacles = OBSTACLES_BY_DIFFICULTY[difficulty] || [];

  return (
    <div className="w-full max-w-4xl mx-auto glass-panel rounded-[2.5rem] p-8 md:p-12 shadow-glass hover:shadow-glass-hover transition-shadow duration-700 relative overflow-hidden group">
      
      {/* Ambient Glow */}
      <div className="absolute -top-24 right-1/2 translate-x-1/2 w-[500px] h-[300px] bg-spartan-rose/5 blur-[80px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-spartan-rose/10"></div>

      <div className="relative z-10 mb-10 flex items-center justify-between">
         <h2 className="text-2xl md:text-3xl font-serif font-bold text-white flex flex-col">
            <span className="text-sm font-sans font-medium text-spartan-rose uppercase tracking-[0.2em] mb-1">Configuration</span>
            <span className="text-gradient-rose">Design Your Moment</span>
         </h2>
         <div className="hidden md:block w-20 h-[1px] bg-white/10"></div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
        
         {/* 01. Race Category */}
         <div className="space-y-5">
            <label className="flex items-center gap-3 text-xs font-bold text-spartan-gray uppercase tracking-[0.15em]">
              <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] text-spartan-rose">01</span>
              Race Level
            </label>
            <div className="bg-black/20 p-1.5 rounded-full flex flex-col sm:flex-row gap-1 shadow-inner">
              {DIFFICULTY_LEVELS.map((level) => {
                 const isSelected = difficulty === level;
                 const formatted = formatDifficulty(level);
                 return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`flex-1 py-3.5 px-6 rounded-full text-sm transition-all duration-500 flex items-center justify-center gap-2 group relative overflow-hidden ${
                        isSelected
                        ? 'bg-gradient-to-r from-white/10 to-white/5 text-white shadow-lg ring-1 ring-white/20'
                        : 'text-gray-500 hover:text-spartan-rose hover:bg-white/5'
                      }`}
                    >
                      <span className={`font-bold uppercase tracking-wider z-10 ${isSelected ? 'text-white' : ''}`}>{formatted.en}</span>
                      {isSelected && <div className="absolute inset-0 bg-white/5 blur-sm"></div>}
                    </button>
                 )
              })}
            </div>
        </div>

        {/* 02. Obstacle Selector */}
        <div className="space-y-5">
          <label className="flex items-center gap-3 text-xs font-bold text-spartan-gray uppercase tracking-[0.15em]">
            <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] text-spartan-rose">02</span>
            Target Obstacle
          </label>
          <div className="relative group">
             <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                <svg className="h-5 w-5 text-spartan-rose/50 group-focus-within:text-spartan-rose transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
             </div>
             
            <select
              value={obstacle}
              onChange={(e) => setObstacle(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-12 py-5 text-white appearance-none focus:outline-none focus:border-spartan-rose/50 focus:ring-1 focus:ring-spartan-rose/30 transition-all font-medium cursor-pointer hover:bg-white/10 backdrop-blur-md"
              required
            >
              <option value="" disabled className="bg-[#1a1a1a] text-gray-500">
                Select an obstacle to conquer...
              </option>
              {availableObstacles.map((obs) => (
                <option key={obs} value={obs} className="bg-[#1a1a1a] text-white py-3">
                  {obs}
                </option>
              ))}
            </select>

             <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-500 group-hover:text-spartan-rose transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
             </div>
          </div>
        </div>

        {/* 03. Vibe Selection */}
        <div className="space-y-5">
          <label className="flex items-center gap-3 text-xs font-bold text-spartan-gray uppercase tracking-[0.15em]">
            <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-[10px] text-spartan-rose">03</span>
            Aesthetic Vibe
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STYLE_PRESETS.map((preset) => {
              const isSelected = style === preset && !customStyle;
              const formattedName = formatStyleName(preset);
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => { setStyle(preset); setCustomStyle(''); }}
                  className={`group relative flex flex-col items-center justify-between p-5 rounded-2xl transition-all duration-500 border h-36 ${
                    isSelected
                      ? 'bg-gradient-to-b from-white/10 to-black border-spartan-rose/40 shadow-glow-rose'
                      : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/20 hover:-translate-y-1'
                  }`}
                >
                  <div className="flex-grow flex items-center justify-center w-full">
                     {getStyleIcon(preset)}
                  </div>
                  
                  <div className="w-full text-center relative z-10">
                      <p className={`text-xs font-bold transition-colors ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                        {formattedName.zh}
                      </p>
                      <p className={`text-[9px] uppercase tracking-wider mt-1.5 font-condensed opacity-80 ${isSelected ? 'text-spartan-rose' : 'text-gray-600'}`}>
                        {formattedName.en}
                      </p>
                  </div>
                </button>
              );
            })}
          </div>
          
          <input
              type="text"
              value={customStyle}
              onChange={(e) => setCustomStyle(e.target.value)}
              placeholder="Or describe your specific vision..."
              className="w-full bg-transparent border-b border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-spartan-rose transition-all mt-4 text-center hover:border-white/30 font-light"
            />
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isLoading || !obstacle}
          className={`w-full py-5 rounded-full text-base font-bold uppercase tracking-[0.25em] transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 relative overflow-hidden shadow-lg group ${
            isLoading || !obstacle
              ? 'bg-white/5 text-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-spartan-red to-spartan-berry text-white hover:shadow-glow-rose hover:brightness-110'
          }`}
        >
           {/* Glass Shine */}
           <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-shimmer transition-all pointer-events-none"></div>

          {isLoading ? (
            <>
              <LoadingFlame />
              <span className="animate-pulse text-xs font-semibold">Constructing...</span>
            </>
          ) : (
            <span className="relative z-10">Generate Guide</span>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;