import React, { useState } from 'react';
import { X, Download, Copy, Check, FileCode, Image as ImageIcon, Film, Palette, Sparkles } from 'lucide-react';
import { LogoConcept } from '../types';

interface ExportModalProps {
  concept: LogoConcept;
  companyName: string;
  tagline?: string;
  rasterImageUrl?: string;
  veoVideoUrl?: string;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  concept,
  companyName,
  tagline,
  rasterImageUrl,
  veoVideoUrl,
  onClose,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedColors, setCopiedColors] = useState(false);

  const handleDownloadSVG = () => {
    const blob = new Blob([concept.svgCode], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${companyName.toLowerCase().replace(/\s+/g, '-')}-logo.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPNG = () => {
    if (rasterImageUrl) {
      const a = document.createElement('a');
      a.href = rasterImageUrl;
      a.download = `${companyName.toLowerCase().replace(/\s+/g, '-')}-logo.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      // Convert SVG string to PNG via canvas blob
      const svgBlob = new Blob([concept.svgCode], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, 1024, 1024);
          const pngUrl = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = pngUrl;
          a.download = `${companyName.toLowerCase().replace(/\s+/g, '-')}-logo.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }
  };

  const handleDownloadVideo = () => {
    if (veoVideoUrl) {
      const a = document.createElement('a');
      a.href = veoVideoUrl;
      a.download = `${companyName.toLowerCase().replace(/\s+/g, '-')}-logo-reveal.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleCopySVG = () => {
    navigator.clipboard.writeText(concept.svgCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyPalette = () => {
    const text = concept.colorPalette.join(', ');
    navigator.clipboard.writeText(text);
    setCopiedColors(true);
    setTimeout(() => setCopiedColors(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Download className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="text-base font-bold text-slate-100">Export Brand Identity Package</h3>
              <p className="text-xs text-slate-400">Download high-res formats & SVG vector source</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Main Download Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* SVG Download */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col justify-between space-y-3">
              <div className="flex items-center space-x-2 text-indigo-400">
                <FileCode className="w-5 h-5" />
                <span className="font-bold text-xs text-slate-200">Vector SVG</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Scalable vector format with embedded 60fps CSS keyframe animations.
              </p>
              <button
                onClick={handleDownloadSVG}
                className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG</span>
              </button>
            </div>

            {/* PNG Download */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col justify-between space-y-3">
              <div className="flex items-center space-x-2 text-purple-400">
                <ImageIcon className="w-5 h-5" />
                <span className="font-bold text-xs text-slate-200">Raster PNG</span>
              </div>
              <p className="text-[11px] text-slate-400">
                High-resolution isolated PNG for web, mobile, and print applications.
              </p>
              <button
                onClick={handleDownloadPNG}
                className="w-full py-2 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </button>
            </div>

            {/* MP4 Download */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col justify-between space-y-3">
              <div className="flex items-center space-x-2 text-pink-400">
                <Film className="w-5 h-5" />
                <span className="font-bold text-xs text-slate-200">Veo 3D MP4</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Cinematic 3D video reveal generated by Google Veo AI model.
              </p>
              <button
                onClick={handleDownloadVideo}
                disabled={!veoVideoUrl}
                className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{veoVideoUrl ? 'Download MP4' : 'Generate MP4 First'}</span>
              </button>
            </div>
          </div>

          {/* Color Palette Specification */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Palette className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-slate-200">Brand Color Specifications</span>
              </div>
              <button
                onClick={handleCopyPalette}
                className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
              >
                {copiedColors ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedColors ? 'Colors Copied!' : 'Copy Hex Codes'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {concept.colorPalette.map((hex, i) => (
                <div key={i} className="flex items-center space-x-2 bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: hex }} />
                  <span className="text-xs font-mono text-slate-300">{hex}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SVG Code Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">SVG Source Code</span>
              <button
                onClick={handleCopySVG}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied Code!' : 'Copy Source Code'}</span>
              </button>
            </div>

            <textarea
              readOnly
              rows={4}
              value={concept.svgCode}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-indigo-300 focus:outline-none resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
