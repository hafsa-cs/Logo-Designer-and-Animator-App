import React from 'react';
import { Sparkles, History, Wand2, Layers, Download } from 'lucide-react';

interface HeaderProps {
  onOpenHistory: () => void;
  onSelectSample: (index: number) => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHistory,
  onSelectSample,
  savedCount,
}) => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
                LogoCraft AI Studio
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Veo & Gemini Powered
              </span>
            </div>
            <p className="text-xs text-slate-400">Design & Animate Company Brand Identities</p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center space-x-3">
          {/* Preset templates dropdown or quick buttons */}
          <div className="hidden md:flex items-center space-x-1.5 text-xs text-slate-400 border-r border-slate-800 pr-3 mr-1">
            <span className="text-slate-500 flex items-center space-x-1 font-medium">
              <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Inspiration:</span>
            </span>
            <button
              onClick={() => onSelectSample(0)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-indigo-600/30 hover:text-indigo-200 text-slate-300 transition-colors"
            >
              Nova Tech
            </button>
            <button
              onClick={() => onSelectSample(1)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-emerald-600/30 hover:text-emerald-200 text-slate-300 transition-colors"
            >
              Aura Botanical
            </button>
            <button
              onClick={() => onSelectSample(2)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-orange-600/30 hover:text-orange-200 text-slate-300 transition-colors"
            >
              Vortex Gaming
            </button>
          </div>

          {/* History Drawer Trigger */}
          <button
            onClick={onOpenHistory}
            className="relative flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700/60 transition-colors"
          >
            <History className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Saved Logos</span>
            {savedCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
