import React, { useState } from 'react';
import { Layers, X, CreditCard, Smartphone, Store, Shirt, Share2, Sparkles } from 'lucide-react';
import { LogoConcept, MockupType } from '../types';
import { MOCKUP_PRESETS } from '../data/presets';

interface MockupStudioProps {
  concept: LogoConcept;
  rasterImageUrl?: string;
  companyName: string;
  tagline?: string;
  onClose: () => void;
}

export const MockupStudio: React.FC<MockupStudioProps> = ({
  concept,
  rasterImageUrl,
  companyName,
  tagline,
  onClose,
}) => {
  const [selectedMockup, setSelectedMockup] = useState<MockupType>('card');

  const getMockupIcon = (id: MockupType) => {
    switch (id) {
      case 'card': return <CreditCard className="w-4 h-4" />;
      case 'appicon': return <Smartphone className="w-4 h-4" />;
      case 'storefront': return <Store className="w-4 h-4" />;
      case 'tshirt': return <Shirt className="w-4 h-4" />;
      case 'social': return <Share2 className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col my-8">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Real-World Brand Mockup Studio
              </h3>
              <p className="text-xs text-slate-400">
                Preview how {companyName}'s logo looks on physical & digital merchandise.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mockup Selector Tabs */}
        <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center space-x-2 overflow-x-auto">
          {MOCKUP_PRESETS.map((m) => {
            const isSelected = selectedMockup === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMockup(m.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {getMockupIcon(m.id)}
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>

        {/* Mockup Display Canvas */}
        <div className="p-8 bg-slate-950 flex items-center justify-center min-h-[420px] relative overflow-hidden">
          {/* Ambient Lighting */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 via-transparent to-purple-950/20 pointer-events-none" />

          {/* MOCKUP 1: Business Card */}
          {selectedMockup === 'card' && (
            <div className="w-full max-w-lg aspect-[1.75/1] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-8 flex flex-col justify-between relative overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl" />
              
              <div className="flex items-center justify-between z-10">
                <div className="w-16 h-16">
                  <div dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 block">Chief Executive Officer</span>
                  <span className="text-sm font-bold text-slate-200">Alex Morgan</span>
                </div>
              </div>

              <div className="z-10">
                <h2 className="text-xl font-black tracking-tight text-white mb-0.5">{companyName}</h2>
                <p className="text-xs text-indigo-300 font-medium">{tagline || concept.visualMetaphor}</p>
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>alex@{companyName.toLowerCase().replace(/\s+/g, '')}.com</span>
                  <span>www.{companyName.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
              </div>
            </div>
          )}

          {/* MOCKUP 2: Mobile App Icon */}
          {selectedMockup === 'appicon' && (
            <div className="flex flex-col items-center space-y-4">
              <div className="w-40 h-40 rounded-[36px] bg-gradient-to-tr from-slate-900 via-slate-950 to-indigo-950 border border-white/20 p-6 shadow-2xl shadow-indigo-500/20 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
              </div>
              <span className="text-sm font-bold text-slate-200">{companyName} App</span>
              <span className="text-xs text-slate-400">iOS 18 & Android Adaptive Icon</span>
            </div>
          )}

          {/* MOCKUP 3: Storefront Signboard */}
          {selectedMockup === 'storefront' && (
            <div className="w-full max-w-xl aspect-[16/9] bg-slate-900 border-4 border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-indigo-500/50" />
              
              <div className="w-28 h-28 mb-4 filter drop-shadow-[0_0_20px_rgba(99,102,241,0.6)]">
                <div dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
              </div>

              <h2 className="text-2xl font-black text-white tracking-widest uppercase text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {companyName}
              </h2>
              <p className="text-xs font-semibold text-indigo-300 uppercase tracking-widest mt-1">
                {tagline || 'Headquarters'}
              </p>
            </div>
          )}

          {/* MOCKUP 4: Merchandise Tee */}
          {selectedMockup === 'tshirt' && (
            <div className="w-72 aspect-[3/4] bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center shadow-2xl relative">
              <div className="w-28 h-28 mb-3 opacity-90">
                <div dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
              </div>
              <span className="text-xs font-bold text-slate-300 tracking-wider uppercase">{companyName}</span>
              <span className="text-[10px] text-slate-500 mt-1">100% Organic Heavyweight Cotton Tee</span>
            </div>
          )}

          {/* MOCKUP 5: Social Banner */}
          {selectedMockup === 'social' && (
            <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              {/* Header Cover */}
              <div className="h-32 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center relative">
                <div className="w-20 h-20 opacity-40">
                  <div dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
                </div>
              </div>
              {/* Avatar overlay */}
              <div className="px-6 pb-6 relative flex items-end justify-between -mt-10">
                <div className="flex items-end space-x-4">
                  <div className="w-20 h-20 rounded-2xl bg-slate-950 border-4 border-slate-900 p-3 shadow-xl flex items-center justify-center">
                    <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: concept.svgCode }} />
                  </div>
                  <div className="pb-1">
                    <h3 className="text-base font-bold text-white">{companyName}</h3>
                    <p className="text-xs text-indigo-400">@{companyName.toLowerCase().replace(/\s+/g, '')}</p>
                  </div>
                </div>
                <button className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                  Follow
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
