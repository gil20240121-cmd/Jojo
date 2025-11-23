import React from 'react';

interface ResultDisplayProps {
  content: string;
  imageUrl?: string;
  obstacleName?: string;
  isImageLoading?: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, imageUrl, obstacleName, isImageLoading = false }) => {
  if (!content) return null;

  const renderContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      const trimmed = line.trim();
      
      // Main Section Headers (H1/H2)
      if (trimmed.startsWith('# ') || trimmed.startsWith('## ')) {
        return (
          <div key={index} className="mt-12 mb-8 relative">
             <h3 className="text-3xl md:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-spartan-rose via-spartan-platinum to-spartan-rose tracking-tight">
              {trimmed.replace(/^#+ /, '')}
            </h3>
            <div className="absolute -bottom-2 left-0 w-16 h-[2px] bg-gradient-to-r from-spartan-rose to-transparent opacity-70"></div>
          </div>
        );
      }
      
      // Focus Points / Angles
      if (trimmed.includes('**[角度') || trimmed.startsWith('**[角度')) {
         return (
          <p key={index} className="text-white font-semibold mt-8 mb-4 text-lg tracking-wide border-l-2 border-spartan-rose pl-6 py-1 bg-gradient-to-r from-white/5 to-transparent">
            {trimmed.replace(/\*\*/g, '')}
          </p>
         );
      }

      // Key-Value pairs
      if (trimmed.startsWith('* **') || trimmed.startsWith('- **') || trimmed.includes('**：')) {
         const parts = trimmed.split('**');
         return (
            <div key={index} className="flex gap-5 mb-5 pl-2 group hover:translate-x-1 transition-transform duration-300">
                <div className="mt-2 w-1.5 h-1.5 rounded-full bg-spartan-gray group-hover:bg-spartan-rose transition-colors flex-shrink-0 ring-2 ring-black"></div>
                <p className="text-gray-300 leading-loose text-sm md:text-base font-light">
                    <span className="font-medium text-spartan-platinum mr-2 tracking-wide">{parts[1]}</span>
                    <span className="text-gray-400 group-hover:text-gray-300 transition-colors">{parts[2]}</span>
                </p>
            </div>
         );
      }

      // List items
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        return (
           <li key={index} className="ml-8 text-gray-400 mb-3 list-disc marker:text-spartan-rose text-sm md:text-base font-light leading-relaxed pl-2">
             {trimmed.substring(2)}
           </li>
        );
      }

      if (trimmed === '') return <div key={index} className="h-4"></div>;

      // Regular Paragraphs
      return (
        <p key={index} className="text-gray-300 leading-loose mb-4 font-light text-sm md:text-base">
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 animate-fade-in-up pb-20">
      {/* Editorial Card */}
      <div id="result-card" className="glass-panel rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 relative bg-[#0a0a0a]">
        
        {/* Header Bar */}
        <div className="relative h-20 flex items-center justify-between px-8 md:px-12 border-b border-white/5 bg-black/40">
            <div className="absolute inset-0 bg-gradient-to-r from-spartan-rose/5 to-transparent opacity-30"></div>
            <div className="relative z-10 flex flex-col">
                <span className="font-serif italic text-spartan-rose text-lg">The Blueprint</span>
                <span className="text-[0.65rem] font-mono uppercase tracking-[0.3em] text-gray-500">
                    Obstacle: {obstacleName || 'Selected'}
                </span>
            </div>
            <div className="relative z-10 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                 <span className="text-lg">🛡️</span>
            </div>
        </div>

        {/* Image Section */}
        {(imageUrl || isImageLoading) && (
          <div className="bg-[#0e0e0e] p-10 md:p-16 flex flex-col items-center justify-center relative min-h-[450px] border-b border-white/5">
             {/* Subtle radial background */}
             <div className="absolute inset-0 bg-gradient-radial from-white/5 to-transparent opacity-50 pointer-events-none"></div>

             {isImageLoading ? (
                <div className="flex flex-col items-center justify-center h-full w-full py-12 z-10">
                    <div className="relative w-24 h-24 mb-6">
                        <div className="absolute inset-0 border border-white/5 rounded-full"></div>
                        <div className="absolute inset-0 border-t border-spartan-rose rounded-full animate-spin opacity-70"></div>
                    </div>
                    <p className="text-spartan-rose font-mono text-[0.65rem] tracking-[0.3em] uppercase animate-pulse">
                        Rendering Concept...
                    </p>
                </div>
             ) : (
                 <div className="relative max-w-xl w-full group z-10">
                    {/* Image Container */}
                    <div className="relative rounded-lg overflow-hidden bg-white p-4 transform transition-all duration-700 group-hover:shadow-glow-rose">
                        <img 
                            src={imageUrl} 
                            alt="Technique Sketch" 
                            className="w-full h-auto object-contain mix-blend-multiply filter contrast-125 grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                        />
                        <div className="absolute bottom-2 right-4">
                            <p className="text-[8px] text-black font-mono uppercase tracking-widest opacity-40">Fig 1.0 / Spartan AI</p>
                        </div>
                    </div>
                    {/* Decorative backdrop behind image */}
                    <div className="absolute -inset-4 bg-white/5 blur-2xl -z-10 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                 </div>
             )}
          </div>
        )}

        {/* Content Body */}
        <div className="p-10 md:p-20 bg-gradient-to-b from-[#0a0a0a] to-[#111]">
          {renderContent(content)}
        </div>
        
        {/* Footer */}
        <div className="bg-black px-10 py-8 border-t border-white/5 flex justify-between items-center">
           <div className="text-[0.6rem] text-gray-600 font-mono tracking-[0.2em] uppercase">
             Spartan Style AI • Exclusive Guide
           </div>
           <div className="w-20 h-[1px] bg-white/10"></div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;