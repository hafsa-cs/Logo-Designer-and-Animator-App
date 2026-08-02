import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Copy, 
  Check, 
  Film, 
  Sparkles, 
  Maximize2, 
  Minimize2, 
  Zap, 
  Box, 
  Activity, 
  PenTool, 
  Waves, 
  Layers,
  Wand2,
  Image as ImageIcon,
  Code,
  Sliders,
  Share2,
  RefreshCw
} from 'lucide-react';
import { ANIMATION_PRESETS } from '../data/presets';
import { AnimationMode, ImageResolution, LogoConcept, VideoStatusResponse } from '../types';

interface LogoViewerProps {
  concept: LogoConcept;
  rasterImageUrl?: string;
  companyName: string;
  tagline?: string;
  onGenerateHighResImage: (resolution: ImageResolution) => void;
  isLoadingImage: boolean;
  onTriggerVeoVideo: (aspectRatio: '16:9' | '9:16') => void;
  veoVideoState: {
    status: 'idle' | 'initiating' | 'polling' | 'downloading' | 'completed' | 'error';
    operationName?: string;
    videoUrl?: string;
    error?: string;
  };
  onOpenMockups: () => void;
  onOpenExport: () => void;
}

export const LogoViewer: React.FC<LogoViewerProps> = ({
  concept,
  rasterImageUrl,
  companyName,
  tagline,
  onGenerateHighResImage,
  isLoadingImage,
  onTriggerVeoVideo,
  veoVideoState,
  onOpenMockups,
  onOpenExport,
}) => {
  const [activeTab, setActiveTab] = useState<'vector' | 'image' | 'video'>('vector');
  const [animationMode, setAnimationMode] = useState<AnimationMode>('perspective-3d');
  const [isPlaying, setIsPlaying] = useState(true);
  const [animSpeed, setAnimSpeed] = useState<number>(1);
  const [glowIntensity, setGlowIntensity] = useState<number>(50);
  const [tiltAngle, setTiltAngle] = useState<number>(15);
  const [backdrop, setBackdrop] = useState<'dark' | 'light' | 'grid' | 'spotlight' | 'neon'>('dark');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Auto switch to video tab when video finishes generating
  useEffect(() => {
    if (veoVideoState.status === 'completed' && veoVideoState.videoUrl) {
      setActiveTab('video');
    }
  }, [veoVideoState.status, veoVideoState.videoUrl]);

  // Auto switch to image tab when raster image finishes
  useEffect(() => {
    if (rasterImageUrl) {
      setActiveTab('image');
    }
  }, [rasterImageUrl]);

  const handleCopyCode = () => {
    if (concept.svgCode) {
      navigator.clipboard.writeText(concept.svgCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const getAnimationIcon = (id: AnimationMode) => {
    switch (id) {
      case 'perspective-3d': return <Box className="w-4 h-4" />;
      case 'neon-scan': return <Zap className="w-4 h-4" />;
      case 'pulse-energy': return <Activity className="w-4 h-4" />;
      case 'morph-sketch': return <PenTool className="w-4 h-4" />;
      case 'liquid-float': return <Waves className="w-4 h-4" />;
      case 'cinematic-intro': return <Film className="w-4 h-4" />;
    }
  };

  // Dynamic CSS classes for interactive vector animation presets
  const getAnimationStyles = () => {
    if (!isPlaying) return {};

    const duration = `${(3 / animSpeed).toFixed(2)}s`;

    switch (animationMode) {
      case 'perspective-3d':
        return {
          transform: `perspective(800px) rotateY(${tiltAngle}deg) rotateX(10deg)`,
          transition: 'transform 0.4s ease-out',
          animation: `float3D ${duration} ease-in-out infinite alternate`,
          filter: `drop-shadow(0 0 ${glowIntensity / 3}px rgba(99, 102, 241, 0.4))`,
        };
      case 'pulse-energy':
        return {
          animation: `pulseGlow ${duration} ease-in-out infinite`,
          filter: `drop-shadow(0 0 ${glowIntensity / 2}px rgba(236, 72, 153, ${glowIntensity / 100}))`,
        };
      case 'neon-scan':
        return {
          filter: `drop-shadow(0 0 ${glowIntensity / 2}px rgba(6, 182, 212, 0.7)) brightness(1.15)`,
          animation: `laserGlow ${duration} linear infinite`,
        };
      case 'liquid-float':
        return {
          animation: `liquidWave ${duration} ease-in-out infinite`,
          filter: `drop-shadow(0 15px 25px rgba(0,0,0,0.5))`,
        };
      case 'cinematic-intro':
        return {
          animation: `cinematicZoom ${duration} cubic-bezier(0.16, 1, 0.3, 1) infinite`,
          filter: `drop-shadow(0 0 ${glowIntensity / 2}px rgba(245, 158, 11, 0.6))`,
        };
      case 'morph-sketch':
      default:
        return {
          animation: `sketchMorph ${duration} ease-in-out infinite alternate`,
          filter: `drop-shadow(0 0 ${glowIntensity / 4}px rgba(99, 102, 241, 0.5))`,
        };
    }
  };

  const getBackdropClass = () => {
    switch (backdrop) {
      case 'light':
        return 'bg-slate-100 text-slate-900 border-slate-300';
      case 'grid':
        return 'bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] bg-slate-950 text-slate-100';
      case 'spotlight':
        return 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-slate-950 text-slate-100';
      case 'neon':
        return 'bg-[linear-gradient(to_right,#1e1b4b_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b_1px,transparent_1px)] bg-[size:2rem_2rem] bg-slate-950 text-slate-100';
      case 'dark':
      default:
        return 'bg-slate-950 text-slate-100 border-slate-800';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
      {/* Dynamic Keyframes Injector */}
      <style>{`
        @keyframes float3D {
          0% { transform: perspective(800px) rotateY(-15deg) rotateX(5deg) translateY(0px); }
          50% { transform: perspective(800px) rotateY(15deg) rotateX(-5deg) translateY(-10px); }
          100% { transform: perspective(800px) rotateY(-15deg) rotateX(5deg) translateY(0px); }
        }
        @keyframes pulseGlow {
          0% { transform: scale(0.98); }
          50% { transform: scale(1.03); }
          100% { transform: scale(0.98); }
        }
        @keyframes laserGlow {
          0% { filter: drop-shadow(0 0 5px #06b6d4) hue-rotate(0deg); }
          50% { filter: drop-shadow(0 0 25px #a855f7) hue-rotate(180deg); }
          100% { filter: drop-shadow(0 0 5px #06b6d4) hue-rotate(360deg); }
        }
        @keyframes liquidWave {
          0% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(1.5deg); }
          66% { transform: translateY(5px) rotate(-1.5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes cinematicZoom {
          0% { transform: scale(0.85); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.85); opacity: 0.7; }
        }
        @keyframes sketchMorph {
          0% { transform: scale(0.97) skewX(0deg); }
          100% { transform: scale(1.02) skewX(1deg); }
        }
      `}</style>

      {/* Top Studio Stage Control Bar */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        {/* View Mode Tabs */}
        <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('vector')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'vector'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Vector Motion (60fps)</span>
          </button>

          <button
            onClick={() => setActiveTab('image')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'image'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Ultra HD Raster Image</span>
          </button>

          <button
            onClick={() => setActiveTab('video')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
              activeTab === 'video'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Veo 3D AI Video</span>
            {veoVideoState.status === 'completed' && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute -top-0.5 -right-0.5" />
            )}
          </button>
        </div>

        {/* Action Controls Right */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenMockups}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Mockup Studio</span>
          </button>

          <button
            onClick={handleCopyCode}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{copiedCode ? 'Copied SVG!' : 'Copy SVG'}</span>
          </button>

          <button
            onClick={onOpenExport}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Logo</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage Area */}
      <div className="relative flex-1 flex flex-col md:flex-row min-h-[480px]">
        {/* Left Side: Canvas Viewer Stage */}
        <div 
          ref={stageRef}
          className={`flex-1 relative flex items-center justify-center p-8 overflow-hidden transition-all ${getBackdropClass()}`}
        >
          {/* Zoom controls float */}
          <div className="absolute top-4 right-4 z-20 flex items-center space-x-1 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl border border-slate-800 text-slate-300 text-xs">
            <button
              onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-800 font-bold"
            >
              -
            </button>
            <span className="w-10 text-center font-mono text-[11px] text-slate-400">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-800 font-bold"
            >
              +
            </button>
            <button
              onClick={() => setZoomLevel(100)}
              className="px-2 h-7 flex items-center justify-center rounded-lg hover:bg-slate-800 text-[10px] uppercase font-bold text-indigo-400"
            >
              Reset
            </button>
          </div>

          {/* Canvas Stage Content based on activeTab */}
          <div 
            className="w-full max-w-md aspect-square flex items-center justify-center transition-transform duration-300"
            style={{ transform: `scale(${zoomLevel / 100})` }}
          >
            {/* TAB 1: Animated Vector SVG */}
            {activeTab === 'vector' && (
              <div
                className="w-full h-full flex items-center justify-center"
                style={getAnimationStyles()}
                dangerouslySetInnerHTML={{ __html: concept.svgCode }}
              />
            )}

            {/* TAB 2: Ultra HD AI Raster Image */}
            {activeTab === 'image' && (
              <div className="w-full h-full flex flex-col items-center justify-center relative group">
                {rasterImageUrl ? (
                  <img
                    src={rasterImageUrl}
                    alt={concept.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-2xl shadow-2xl border border-white/10"
                  />
                ) : (
                  <div className="w-full h-full rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/60 p-6 flex flex-col items-center justify-center text-center space-y-4">
                    <Wand2 className="w-10 h-10 text-indigo-400 animate-pulse" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">No Image Rendered Yet</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs">
                        Use Gemini 3 Pro Image model to render a high-resolution, photorealistic raster logo.
                      </p>
                    </div>
                    <div className="flex space-x-2 pt-2">
                      {(['1K', '2K', '4K'] as ImageResolution[]).map((res) => (
                        <button
                          key={res}
                          onClick={() => onGenerateHighResImage(res)}
                          disabled={isLoadingImage}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors disabled:opacity-50"
                        >
                          Render {res}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isLoadingImage && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center space-y-3 z-30">
                    <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                    <span className="text-xs font-bold text-indigo-300">
                      Generating Ultra HD Image with gemini-3-pro-image...
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Veo 3D AI Video Reveal */}
            {activeTab === 'video' && (
              <div className="w-full h-full flex flex-col items-center justify-center relative">
                {veoVideoState.videoUrl ? (
                  <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative group">
                    <video
                      src={veoVideoState.videoUrl}
                      controls
                      autoPlay
                      loop
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full rounded-2xl border-2 border-dashed border-indigo-500/30 bg-slate-950/80 p-6 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-600 p-0.5 shadow-lg shadow-purple-500/30">
                      <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                        <Film className="w-6 h-6 text-purple-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">
                        Animate Logo into 3D Video (Veo AI)
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs">
                        Generate a 3D animated cinematic video reveal using Google Veo video generation model.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
                      <button
                        onClick={() => onTriggerVeoVideo('16:9')}
                        disabled={veoVideoState.status === 'initiating' || veoVideoState.status === 'polling' || veoVideoState.status === 'downloading'}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Generate Veo 16:9 Video</span>
                      </button>

                      <button
                        onClick={() => onTriggerVeoVideo('9:16')}
                        disabled={veoVideoState.status === 'initiating' || veoVideoState.status === 'polling' || veoVideoState.status === 'downloading'}
                        className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                      >
                        <span>9:16 Vertical</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Veo Video Generation Progress Overlay */}
                {(veoVideoState.status === 'initiating' || veoVideoState.status === 'polling' || veoVideoState.status === 'downloading') && (
                  <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center space-y-4 z-30 border border-purple-500/40">
                    <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                    <div>
                      <h4 className="text-sm font-bold text-purple-200">
                        Synthesizing 3D Veo Video Reveal...
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        {veoVideoState.status === 'initiating' && 'Sending initial prompt & logo keyframe to Veo 3.1...'}
                        {veoVideoState.status === 'polling' && 'Veo model is rendering 3D motion frames (this may take 1-2 mins)...'}
                        {veoVideoState.status === 'downloading' && 'Downloading & preparing MP4 stream...'}
                      </p>
                    </div>
                  </div>
                )}

                {veoVideoState.status === 'error' && (
                  <div className="mt-3 text-xs text-rose-400 bg-rose-950/40 border border-rose-800/60 p-3 rounded-xl max-w-xs text-center">
                    {veoVideoState.error || 'Video generation error. Please retry.'}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Studio Control Panel */}
        <div className="w-full md:w-80 bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 p-5 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Animation FX Preset</span>
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              </h3>

              <div className="grid grid-cols-2 gap-2 mt-2.5">
                {ANIMATION_PRESETS.map((preset) => {
                  const isSelected = animationMode === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setAnimationMode(preset.id)}
                      className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        isSelected
                          ? 'bg-indigo-950/80 border-indigo-500 text-indigo-200 shadow-md ring-1 ring-indigo-500/40'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2 text-xs font-bold mb-1">
                        {getAnimationIcon(preset.id)}
                        <span className="truncate">{preset.name.split(' ')[0]}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 line-clamp-1">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animation Adjustments Sliders */}
            <div className="space-y-4 pt-3 border-t border-slate-800">
              {/* Play / Pause Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Playback State</span>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors ${
                    isPlaying
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-indigo-600 text-white'
                  }`}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play Motion'}</span>
                </button>
              </div>

              {/* Speed Slider */}
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                  <span className="font-semibold">Motion Speed</span>
                  <span className="font-mono text-indigo-400">{animSpeed}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.25"
                  value={animSpeed}
                  onChange={(e) => setAnimSpeed(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Glow Intensity Slider */}
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                  <span className="font-semibold">Neon Aura Glow</span>
                  <span className="font-mono text-indigo-400">{glowIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={glowIntensity}
                  onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* 3D Tilt Angle */}
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                  <span className="font-semibold">3D Tilt Angle</span>
                  <span className="font-mono text-indigo-400">{tiltAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  value={tiltAngle}
                  onChange={(e) => setTiltAngle(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Stage Backdrop Selector */}
            <div className="pt-3 border-t border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Stage Backdrop
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {[
                  { id: 'dark', label: 'Dark' },
                  { id: 'light', label: 'Light' },
                  { id: 'grid', label: 'Grid' },
                  { id: 'spotlight', label: 'Spot' },
                  { id: 'neon', label: 'Cyber' },
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setBackdrop(b.id as any)}
                    className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all border ${
                      backdrop === b.id
                        ? 'bg-indigo-600 text-white border-indigo-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick High-Res Render Trigger */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <button
              onClick={() => onGenerateHighResImage('2K')}
              disabled={isLoadingImage}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center justify-center space-x-1.5 transition-all disabled:opacity-50"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Render 2K Image Logo (Gemini 3 Pro)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
