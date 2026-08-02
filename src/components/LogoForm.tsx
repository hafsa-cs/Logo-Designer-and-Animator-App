import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Wand2, 
  Palette, 
  Cpu, 
  ShoppingBag, 
  TrendingUp, 
  Leaf, 
  HeartPulse, 
  Utensils, 
  Gamepad2, 
  Building2, 
  RotateCcw,
  Check,
  Sliders,
  Image as ImageIcon
} from 'lucide-react';
import { COLOR_PALETTES, INDUSTRIES, SAMPLE_TEMPLATES, STYLE_PRESETS } from '../data/presets';
import { AspectRatioType, ImageResolution, IndustryType, LogoDesignRequest, StylePreset } from '../types';

interface LogoFormProps {
  onSubmit: (request: LogoDesignRequest) => void;
  isLoading: boolean;
  initialValues?: Partial<LogoDesignRequest>;
}

export const LogoForm: React.FC<LogoFormProps> = ({
  onSubmit,
  isLoading,
  initialValues,
}) => {
  const [companyName, setCompanyName] = useState(initialValues?.companyName || '');
  const [tagline, setTagline] = useState(initialValues?.tagline || '');
  const [industry, setIndustry] = useState<IndustryType>(initialValues?.industry || 'technology');
  const [style, setStyle] = useState<StylePreset>(initialValues?.style || 'minimalist');
  const [colorPalette, setColorPalette] = useState(initialValues?.colorPalette || COLOR_PALETTES[0].name);
  const [description, setDescription] = useState(initialValues?.description || '');
  const [imageSize, setImageSize] = useState<ImageResolution>(initialValues?.imageSize || '1K');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioType>(initialValues?.aspectRatio || '1:1');
  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    if (initialValues) {
      if (initialValues.companyName !== undefined) setCompanyName(initialValues.companyName);
      if (initialValues.tagline !== undefined) setTagline(initialValues.tagline);
      if (initialValues.industry !== undefined) setIndustry(initialValues.industry);
      if (initialValues.style !== undefined) setStyle(initialValues.style);
      if (initialValues.colorPalette !== undefined) setColorPalette(initialValues.colorPalette);
      if (initialValues.description !== undefined) setDescription(initialValues.description);
      if (initialValues.imageSize !== undefined) setImageSize(initialValues.imageSize);
      if (initialValues.aspectRatio !== undefined) setAspectRatio(initialValues.aspectRatio);
    }
  }, [initialValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) return;

    onSubmit({
      companyName: companyName.trim(),
      tagline: tagline.trim(),
      industry,
      style,
      colorPalette,
      description: description.trim(),
      imageSize,
      aspectRatio,
    });
  };

  const loadSample = (index: number) => {
    const sample = SAMPLE_TEMPLATES[index];
    if (sample) {
      setCompanyName(sample.companyName);
      setTagline(sample.tagline);
      setIndustry(sample.industry);
      setStyle(sample.style);
      setColorPalette(sample.colorPalette);
      setDescription(sample.description);
      setImageSize(sample.imageSize);
      setAspectRatio(sample.aspectRatio);
    }
  };

  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Palette': return <Palette className="w-4 h-4" />;
      case 'ShoppingBag': return <ShoppingBag className="w-4 h-4" />;
      case 'TrendingUp': return <TrendingUp className="w-4 h-4" />;
      case 'Leaf': return <Leaf className="w-4 h-4" />;
      case 'HeartPulse': return <HeartPulse className="w-4 h-4" />;
      case 'Utensils': return <Utensils className="w-4 h-4" />;
      case 'Gamepad2': return <Gamepad2 className="w-4 h-4" />;
      case 'Building2': return <Building2 className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Decorative top ambient glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-indigo-400" />
            <span>Design New Logo</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Describe your brand to generate vector logo concepts and 3D motion animations.
          </p>
        </div>

        {/* Quick Sample Selector */}
        <div className="flex items-center space-x-1">
          <span className="text-[11px] text-slate-400 mr-1 hidden sm:inline">Try preset:</span>
          {SAMPLE_TEMPLATES.slice(0, 3).map((tmpl, idx) => (
            <button
              key={tmpl.companyName}
              type="button"
              onClick={() => loadSample(idx)}
              className="px-2 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors"
            >
              {tmpl.companyName.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Company Name & Tagline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Company Name <span className="text-indigo-400">*</span>
            </label>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Zenith Dynamics"
              className="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Tagline <span className="text-slate-500">(Optional)</span>
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Shaping Intelligent Horizons"
              className="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>
        </div>

        {/* Industry Chips */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Industry & Domain
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {INDUSTRIES.map((ind) => {
              const selected = industry === ind.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setIndustry(ind.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    selected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 border border-indigo-400'
                      : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className={selected ? 'text-white' : 'text-slate-400'}>
                    {getIndustryIcon(ind.icon)}
                  </span>
                  <span className="truncate">{ind.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Style Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Visual Style Aesthetic
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {STYLE_PRESETS.map((st) => {
              const selected = style === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStyle(st.id)}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    selected
                      ? 'bg-indigo-950/60 border-indigo-500 text-slate-100 shadow-lg shadow-indigo-950/40'
                      : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold text-xs mb-1">
                    <span>{st.label}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight line-clamp-2">
                    {st.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Palette Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Color Palette Theme
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {COLOR_PALETTES.map((pal) => {
              const selected = colorPalette === pal.name;
              return (
                <button
                  key={pal.name}
                  type="button"
                  onClick={() => setColorPalette(pal.name)}
                  className={`p-2.5 rounded-xl border flex flex-col space-y-2 text-left transition-all ${
                    selected
                      ? 'bg-slate-800 border-indigo-500 shadow-md ring-1 ring-indigo-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium text-slate-200">
                    <span className="truncate">{pal.name}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                  </div>
                  <div className="flex items-center space-x-1">
                    {pal.colors.map((c, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full shadow-inner border border-white/10"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Description & Metaphor Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
            Key Symbols & Vision <span className="text-slate-500">(Optional)</span>
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe any symbols, metaphors, or motifs (e.g., 'a soaring phoenix wrapped around a quantum node', 'interlocking geometric leaf and droplet')..."
            className="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
          />
        </div>

        {/* Advanced Output Settings Toggle */}
        <div className="border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{showAdvanced ? 'Hide Advanced Render Options' : 'Show Advanced Render Options (Resolution, Aspect Ratio)'}</span>
          </button>

          {showAdvanced && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
              {/* Image Resolution */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Image Resolution (gemini-3-pro-image)</span>
                </label>
                <div className="flex space-x-2">
                  {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
                    <button
                      key={res}
                      type="button"
                      onClick={() => setImageSize(res)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        imageSize === res
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {res}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Ratio */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Aspect Ratio
                </label>
                <div className="flex space-x-2">
                  {[
                    { id: '1:1', label: '1:1 Square' },
                    { id: '16:9', label: '16:9 Banner' },
                    { id: '9:16', label: '9:16 Vertical' },
                  ].map((ar) => (
                    <button
                      key={ar.id}
                      type="button"
                      onClick={() => setAspectRatio(ar.id as AspectRatioType)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        aspectRatio === ar.id
                          ? 'bg-indigo-600 text-white font-bold'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {ar.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !companyName.trim()}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.99]"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>AI Engine Architecting Logo Concepts...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate Animated Logo Concepts</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
