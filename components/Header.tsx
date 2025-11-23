import React from 'react';

interface HeaderProps {
  onExport?: () => void;
  canExport?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onExport, canExport = false }) => {
  return (
    <header className="w-full py-5 sticky top-0 z-50 bg-black/5 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo Icon */}
          <div className="relative group cursor-pointer" onClick={() => window.location.reload()}>
             <div className="absolute inset-0 bg-spartan-accent blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
             <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-spartan-surface to-black flex items-center justify-center shadow-lg ring-1 ring-white/10 group-hover:ring-spartan-rose/30 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-spartan-rose" viewBox="0 0 24 24" fill="currentColor">
                   <path fillRule="evenodd" d="M12 2L2 7v6c0 5.5 3.8 10.7 10 12 6.2-1.3 10-6.5 10-12V7l-10-5zm0 2.18l8 4V13c0 4.6-3.09 8.96-8 10.14-4.91-1.18-8-5.54-8-10.14V8.18l8-4z" clipRule="evenodd" />
                </svg>
             </div>
          </div>
          
          <div className="flex flex-col justify-center cursor-pointer" onClick={() => window.location.reload()}>
            <h1 className="text-xl font-serif italic font-bold tracking-tight text-white leading-none">
              Warrior<span className="text-spartan-rose not-italic font-sans font-light ml-1">Aura</span>
            </h1>
          </div>
        </div>

        {/* Visual Nav */}
        <nav className="flex gap-3">
            <button className="p-2.5 rounded-full hover:bg-white/5 transition-colors text-spartan-gold/80 hover:text-spartan-gold" title="Gallery (Coming Soon)">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            </button>
            
            <button 
                onClick={canExport ? onExport : undefined}
                disabled={!canExport}
                className={`p-2.5 rounded-full transition-all duration-300 relative group ${
                    canExport 
                    ? 'text-spartan-rose bg-white/5 hover:bg-spartan-rose/20 hover:shadow-glow-rose cursor-pointer' 
                    : 'text-gray-700 cursor-not-allowed opacity-50'
                }`}
                title={canExport ? "Download Guide" : "Generate a guide to download"}
            >
                {canExport && (
                    <span className="absolute top-0 right-0 w-2 h-2 bg-spartan-accent rounded-full animate-pulse"></span>
                )}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
            </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;