import React from 'react';
import { Sparkles, Check, ArrowRight, Wand2, RefreshCw, Eye } from 'lucide-react';
import { LogoConcept } from '../types';

interface ConceptSelectorProps {
  concepts: LogoConcept[];
  selectedConceptId: string | null;
  onSelectConcept: (concept: LogoConcept) => void;
  onGenerateImageLogo: (concept: LogoConcept) => void;
  onRegenerateConcepts: () => void;
  isLoadingImage: boolean;
}

export const ConceptSelector: React.FC<ConceptSelectorProps> = ({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onGenerateImageLogo,
  onRegenerateConcepts,
  isLoadingImage,
}) => {
  if (concepts.length === 0) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h3 className="text-lg font-bold text-slate-100">
              AI Generated Logo Concepts
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Choose a concept to open in the 3D Animation Studio & High-Res Image Generator.
          </p>
        </div>

        <button
          onClick={onRegenerateConcepts}
          className="flex items-center space-x-2 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
          <span>Regenerate Concepts</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {concepts.map((concept, index) => {
          const isSelected = selectedConceptId === concept.id;

          return (
            <div
              key={concept.id || index}
              className={`group relative rounded-2xl border transition-all overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-950 border-indigo-500 ring-2 ring-indigo-500/40 shadow-2xl shadow-indigo-950/50'
                  : 'bg-slate-950/70 border-slate-800/90 hover:border-slate-700 hover:bg-slate-950'
              }`}
            >
              {/* Concept Number Badge */}
              <div className="absolute top-3 left-3 z-10 flex items-center space-x-1.5">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 text-indigo-300 border border-slate-700 backdrop-blur-sm">
                  Concept {index + 1}
                </span>
              </div>

              {/* Top Interactive Vector SVG Canvas Preview */}
              <div 
                onClick={() => onSelectConcept(concept)}
                className="w-full aspect-square bg-slate-900/90 border-b border-slate-800 flex items-center justify-center p-6 relative cursor-pointer overflow-hidden group-hover:bg-slate-900 transition-colors"
              >
                {/* SVG Render */}
                <div
                  className="w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500"
                  dangerouslySetInnerHTML={{ __html: concept.svgCode }}
                />

                <div className="absolute inset-0 bg-indigo-950/0 group-hover:bg-indigo-950/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="px-3 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold shadow-lg flex items-center space-x-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Open Studio</span>
                  </span>
                </div>
              </div>

              {/* Concept Details Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-base font-bold text-slate-100 mb-1 flex items-center justify-between">
                    <span>{concept.title}</span>
                    {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {concept.description}
                  </p>

                  <div className="mt-3 text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-300">Metaphor: </span>
                    <span>{concept.visualMetaphor}</span>
                  </div>
                </div>

                {/* Color Palette Chips */}
                <div>
                  <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider mb-1.5">
                    Palette
                  </div>
                  <div className="flex items-center space-x-1.5">
                    {concept.colorPalette.map((hex, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border border-white/10 shadow-sm"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                {/* Concept Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => onSelectConcept(concept)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      isSelected
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <span>Open in Animation Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onGenerateImageLogo(concept)}
                    disabled={isLoadingImage}
                    className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-indigo-950/80 hover:bg-indigo-900/80 text-indigo-300 border border-indigo-800/60 flex items-center justify-center space-x-1.5 transition-colors disabled:opacity-50"
                  >
                    <Wand2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Render Ultra HD Image (Gemini)</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
