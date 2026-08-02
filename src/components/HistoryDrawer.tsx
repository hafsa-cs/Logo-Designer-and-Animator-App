import React from 'react';
import { X, Trash2, ArrowRight, Sparkles, Clock, Layers } from 'lucide-react';
import { GeneratedLogo } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedLogos: GeneratedLogo[];
  onSelectLogo: (logo: GeneratedLogo) => void;
  onDeleteLogo: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  savedLogos,
  onSelectLogo,
  onDeleteLogo,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex justify-end">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-slate-100">Saved Logo Projects</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {savedLogos.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <Layers className="w-10 h-10 text-slate-600" />
              <h4 className="text-sm font-semibold text-slate-300">No Saved Logos Yet</h4>
              <p className="text-xs text-slate-500">
                Generate your first logo design to automatically save it to your project history.
              </p>
            </div>
          ) : (
            savedLogos.map((logo) => (
              <div
                key={logo.id}
                className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between space-y-3 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">
                      {logo.request.companyName}
                    </h4>
                    <span className="text-[11px] text-slate-500">
                      {new Date(logo.createdAt).toLocaleDateString()} • {logo.request.industry}
                    </span>
                  </div>
                  <button
                    onClick={() => onDeleteLogo(logo.id)}
                    className="w-7 h-7 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* SVG Thumbnail */}
                <div 
                  onClick={() => {
                    onSelectLogo(logo);
                    onClose();
                  }}
                  className="w-full h-32 bg-slate-900 rounded-xl p-4 border border-slate-800/80 flex items-center justify-center cursor-pointer group-hover:bg-slate-900/80 transition-colors"
                >
                  <div
                    className="w-full h-full flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: logo.concept.svgCode }}
                  />
                </div>

                <button
                  onClick={() => {
                    onSelectLogo(logo);
                    onClose();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Open in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {savedLogos.length > 0 && (
          <div className="p-4 border-t border-slate-800">
            <button
              onClick={onClearAll}
              className="w-full py-2 rounded-xl bg-rose-950/30 hover:bg-rose-900/50 text-rose-300 border border-rose-800/50 text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
