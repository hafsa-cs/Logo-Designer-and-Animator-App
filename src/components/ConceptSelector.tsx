import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, Wand2, RefreshCw, Eye, Sliders, X, Send, Loader2 } from 'lucide-react';
import { LogoConcept } from '../types';

interface ConceptSelectorProps {
  concepts: LogoConcept[];
  selectedConceptId: string | null;
  onSelectConcept: (concept: LogoConcept) => void;
  onGenerateImageLogo: (concept: LogoConcept) => void;
  onRegenerateConcepts: () => void;
  onIterateConcept?: (concept: LogoConcept, prompt: string) => Promise<void> | void;
  isLoadingImage: boolean;
  isIterating?: boolean;
}

const PRESET_TWEAKS = [
  'Make it more minimalist with thinner geometric strokes',
  'Use a dark luxury gold and obsidian color palette',
  'Incorporate smoother rounded organic contours',
  'Make typography bold, sharp, and futuristic',
  'Add glowing gradient accent highlights',
];

export const ConceptSelector: React.FC<ConceptSelectorProps> = ({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onGenerateImageLogo,
  onRegenerateConcepts,
  onIterateConcept,
  isLoadingImage,
  isIterating = false,
}) => {
  const [activeIterateConcept, setActiveIterateConcept] = useState<LogoConcept | null>(null);
  const [iterationPrompt, setIterationPrompt] = useState('');

  if (concepts.length === 0) return null;

  const handleStartIteration = (concept: LogoConcept) => {
    setActiveIterateConcept(concept);
    setIterationPrompt('');
  };

  const handleCloseIteration = () => {
    setActiveIterateConcept(null);
    setIterationPrompt('');
  };

  const handleSubmitIteration = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeIterateConcept || !iterationPrompt.trim() || !onIterateConcept) return;

    await onIterateConcept(activeIterateConcept, iterationPrompt.trim());
    handleCloseIteration();
  };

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
            Choose a concept to open in the 3D Animation Studio, or click <strong className="text-indigo-300">Iterate</strong> to prompt AI for variations.
          </p>
        </div>

        <button
          onClick={onRegenerateConcepts}
          className="flex items-center space-x-2 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
          <span>Regenerate All Concepts</span>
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
              {/* Concept Number Badge & Iterate Badge */}
              <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 text-indigo-300 border border-slate-700 backdrop-blur-sm pointer-events-auto">
                  Concept {index + 1}
                </span>

                <button
                  type="button"
                  onClick={() => handleStartIteration(concept)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-900/90 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-700/80 backdrop-blur-sm transition-all shadow-md flex items-center space-x-1 pointer-events-auto"
                  title="Prompt AI to iterate on this concept"
                >
                  <Sliders className="w-3 h-3" />
                  <span>Iterate</span>
                </button>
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
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectConcept(concept)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        isSelected
                          ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      <span>Select</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStartIteration(concept)}
                      className="py-2 px-3 rounded-xl text-xs font-bold bg-indigo-950/90 hover:bg-indigo-900 text-indigo-300 border border-indigo-800/80 flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Sliders className="w-3 h-3 text-indigo-400" />
                      <span>Iterate</span>
                    </button>
                  </div>

                  <button
                    onClick={() => onGenerateImageLogo(concept)}
                    disabled={isLoadingImage}
                    className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700/90 text-slate-300 border border-slate-700/80 flex items-center justify-center space-x-1.5 transition-colors disabled:opacity-50"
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

      {/* Concept Iteration Modal Dialog */}
      {activeIterateConcept && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col animate-fade-in">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <div>
                  <h3 className="text-base font-bold text-slate-100">
                    Iterate Concept: {activeIterateConcept.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Describe how you'd like Gemini to refine or alter this concept
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseIteration}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmitIteration} className="p-6 space-y-5">
              {/* Thumbnail of concept being iterated */}
              <div className="flex items-center space-x-4 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div 
                  className="w-16 h-16 bg-slate-900 rounded-lg p-2 border border-slate-800 flex items-center justify-center shrink-0"
                  dangerouslySetInnerHTML={{ __html: activeIterateConcept.svgCode }}
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{activeIterateConcept.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{activeIterateConcept.description}</p>
                </div>
              </div>

              {/* Quick Preset Tweak Chips */}
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-2">
                  Quick Prompt Suggestions:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_TWEAKS.map((tweak, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIterationPrompt(tweak)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-950 hover:text-indigo-300 hover:border-indigo-700 border border-slate-700 text-slate-300 transition-colors"
                    >
                      {tweak}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Prompt Textarea */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  Refinement Instructions:
                </label>
                <textarea
                  required
                  rows={3}
                  value={iterationPrompt}
                  onChange={(e) => setIterationPrompt(e.target.value)}
                  placeholder="e.g. Make the emblem sleeker with thinner neon blue lines and sharp geometric angles..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseIteration}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isIterating || !iterationPrompt.trim()}
                  className="py-2.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-950 flex items-center space-x-2 disabled:opacity-50"
                >
                  {isIterating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Iterating with Gemini...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Variations</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
