import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Wand2, Layers, AlertTriangle } from 'lucide-react';
import { Header } from './components/Header';
import { LogoForm } from './components/LogoForm';
import { ConceptSelector } from './components/ConceptSelector';
import { LogoViewer } from './components/LogoViewer';
import { MockupStudio } from './components/MockupStudio';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ExportModal } from './components/ExportModal';
import { 
  AspectRatioType, 
  GeneratedLogo, 
  ImageResolution, 
  LogoConcept, 
  LogoDesignRequest 
} from './types';
import { SAMPLE_TEMPLATES } from './data/presets';

const STORAGE_KEY = 'logocraft_saved_projects_v1';

export default function App() {
  const [request, setRequest] = useState<LogoDesignRequest | null>(null);
  const [concepts, setConcepts] = useState<LogoConcept[]>([]);
  const [selectedConcept, setSelectedConcept] = useState<LogoConcept | null>(null);
  const [rasterImageUrl, setRasterImageUrl] = useState<string | undefined>(undefined);
  const [savedLogos, setSavedLogos] = useState<GeneratedLogo[]>([]);
  
  const [isLoadingConcepts, setIsLoadingConcepts] = useState(false);
  const [isIteratingConcepts, setIsIteratingConcepts] = useState(false);
  const [isLoadingImage, setIsLoadingImage] = useState(false);
  
  const [veoVideoState, setVeoVideoState] = useState<{
    status: 'idle' | 'initiating' | 'polling' | 'downloading' | 'completed' | 'error';
    operationName?: string;
    videoUrl?: string;
    error?: string;
  }>({ status: 'idle' });

  const [showHistory, setShowHistory] = useState(false);
  const [showMockups, setShowMockups] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [initialFormValues, setInitialFormValues] = useState<Partial<LogoDesignRequest>>({});

  // Load saved logos from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedLogos(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse saved logos from localStorage', e);
    }
  }, []);

  // Save logos to localStorage when updated
  const saveLogosToStorage = (updated: GeneratedLogo[]) => {
    setSavedLogos(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save logos to localStorage', e);
    }
  };

  // Generate Logo Concepts (Call server API)
  const handleFormSubmit = async (reqData: LogoDesignRequest) => {
    setRequest(reqData);
    setIsLoadingConcepts(true);
    setErrorMessage(null);
    setRasterImageUrl(undefined);
    setVeoVideoState({ status: 'idle' });

    try {
      const res = await fetch('/api/generate-concepts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reqData),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to generate logo concepts');
      }

      const data = await res.json();
      const generatedConcepts: LogoConcept[] = data.concepts || [];

      if (generatedConcepts.length === 0) {
        throw new Error('No concepts returned from AI model.');
      }

      setConcepts(generatedConcepts);
      setSelectedConcept(generatedConcepts[0]);

      // Fire celebratory confetti on successful AI concept synthesis!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Save initial project to history
      const newSavedItem: GeneratedLogo = {
        id: `logo_${Date.now()}`,
        createdAt: Date.now(),
        request: reqData,
        concept: generatedConcepts[0],
      };
      saveLogosToStorage([newSavedItem, ...savedLogos]);

    } catch (err: any) {
      console.error('Error generating concepts:', err);
      setErrorMessage(err.message || 'Error communicating with AI engine.');
    } finally {
      setIsLoadingConcepts(false);
    }
  };

  // Iterate / Refine a Logo Concept with user instructions
  const handleIterateConcept = async (baseConcept: LogoConcept, userPrompt: string) => {
    setIsIteratingConcepts(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/iterate-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          baseConcept,
          request,
          userPrompt,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to iterate logo concept');
      }

      const data = await res.json();
      const newVariations: LogoConcept[] = data.concepts || [];

      if (newVariations.length === 0) {
        throw new Error('No variation concepts returned from AI.');
      }

      // Prepend new variations to current concepts list so they appear at the front
      setConcepts((prev) => [...newVariations, ...prev]);
      setSelectedConcept(newVariations[0]);
      setRasterImageUrl(undefined);

      // Celebrate iteration synthesis
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });

      // Save iteration to project history
      if (request) {
        const newSavedItem: GeneratedLogo = {
          id: `logo_${Date.now()}`,
          createdAt: Date.now(),
          request: {
            ...request,
            description: `${request.description || ''} (Iteration: "${userPrompt}")`,
          },
          concept: newVariations[0],
        };
        saveLogosToStorage([newSavedItem, ...savedLogos]);
      }

    } catch (err: any) {
      console.error('Error iterating concept:', err);
      setErrorMessage(err.message || 'Failed to generate concept variations.');
    } finally {
      setIsIteratingConcepts(false);
    }
  };

  // Generate Ultra HD Raster Image with gemini-3-pro-image
  const handleGenerateImageLogo = async (conceptToRender?: LogoConcept, resolution: ImageResolution = '1K') => {
    const targetConcept = conceptToRender || selectedConcept;
    if (!targetConcept || !request) return;

    setIsLoadingImage(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/generate-image-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: targetConcept.rasterPrompt || `${request.companyName} logo design, ${targetConcept.title}, ${targetConcept.visualMetaphor}`,
          aspectRatio: request.aspectRatio || '1:1',
          imageSize: resolution,
        }),
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || 'Failed to generate image logo');
      }

      const data = await res.json();
      if (data.imageUrl) {
        setRasterImageUrl(data.imageUrl);

        // Update in saved logos
        const updatedLogos = savedLogos.map((item) => {
          if (item.request.companyName === request.companyName) {
            return { ...item, rasterImageUrl: data.imageUrl };
          }
          return item;
        });
        saveLogosToStorage(updatedLogos);
      }
    } catch (err: any) {
      console.error('Error generating image logo:', err);
      setErrorMessage(err.message || 'Failed to render high-res image logo.');
    } finally {
      setIsLoadingImage(false);
    }
  };

  // Trigger Veo AI Video Reveal Generation
  const handleTriggerVeoVideo = async (aspectRatio: '16:9' | '9:16' = '16:9') => {
    if (!selectedConcept || !request) return;

    setVeoVideoState({ status: 'initiating' });

    try {
      const res = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `3D animated cinematic logo reveal of ${request.companyName}, ${selectedConcept.title}. Glowing neon specular reflections, fluid particle explosion, metallic finish, 60fps luxury motion graphics`,
          imageBase64: rasterImageUrl,
          aspectRatio,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to start video generation.');
      }

      const { operationName } = await res.json();
      setVeoVideoState({ status: 'polling', operationName });

      // Start Polling Loop
      pollVeoStatus(operationName);

    } catch (err: any) {
      console.error('Error starting video generation:', err);
      setVeoVideoState({ status: 'error', error: err.message });
    }
  };

  // Poll Veo Operation Status
  const pollVeoStatus = async (opName: string) => {
    const maxRetries = 40; // ~2 mins max polling
    let attempt = 0;

    const interval = setInterval(async () => {
      attempt++;
      try {
        const statusRes = await fetch('/api/video-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ operationName: opName }),
        });

        if (!statusRes.ok) {
          throw new Error('Failed to query video status.');
        }

        const { done, error } = await statusRes.json();

        if (error) {
          clearInterval(interval);
          setVeoVideoState({ status: 'error', error });
          return;
        }

        if (done) {
          clearInterval(interval);
          // Download Video Stream
          setVeoVideoState({ status: 'downloading', operationName: opName });
          await downloadVeoVideo(opName);
        } else if (attempt >= maxRetries) {
          clearInterval(interval);
          setVeoVideoState({ status: 'error', error: 'Video generation timed out. Please try again.' });
        }
      } catch (err: any) {
        console.error('Error polling video status:', err);
        clearInterval(interval);
        setVeoVideoState({ status: 'error', error: err.message });
      }
    }, 4000);
  };

  // Download Veo Video Binary Stream
  const downloadVeoVideo = async (opName: string) => {
    try {
      const downloadRes = await fetch('/api/video-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operationName: opName }),
      });

      if (!downloadRes.ok) {
        throw new Error('Failed to download video stream.');
      }

      const blob = await downloadRes.blob();
      const videoObjectUrl = URL.createObjectURL(blob);

      setVeoVideoState({
        status: 'completed',
        operationName: opName,
        videoUrl: videoObjectUrl,
      });

      // Celebration Confetti
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
      });

    } catch (err: any) {
      console.error('Error downloading video stream:', err);
      setVeoVideoState({ status: 'error', error: err.message });
    }
  };

  const handleSelectSampleHeader = (index: number) => {
    const sample = SAMPLE_TEMPLATES[index];
    if (sample) {
      setInitialFormValues(sample);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectHistoryLogo = (logo: GeneratedLogo) => {
    setRequest(logo.request);
    setConcepts([logo.concept]);
    setSelectedConcept(logo.concept);
    setRasterImageUrl(logo.rasterImageUrl);
    setVeoVideoState({ status: 'idle' });
  };

  const handleDeleteSavedLogo = (id: string) => {
    const updated = savedLogos.filter((l) => l.id !== id);
    saveLogosToStorage(updated);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        onOpenHistory={() => setShowHistory(true)}
        onSelectSample={handleSelectHeaderSample => handleSelectSampleHeader(handleSelectHeaderSample)}
        savedCount={savedLogos.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Error Alert if any */}
        {errorMessage && (
          <div className="bg-rose-950/60 border border-rose-800 text-rose-200 p-4 rounded-2xl flex items-center justify-between text-xs sm:text-sm animate-fade-in shadow-xl">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-bold underline hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Input Form Wizard */}
        <LogoForm
          onSubmit={handleFormSubmit}
          isLoading={isLoadingConcepts}
          initialValues={initialFormValues}
        />

        {/* AI Concepts Grid */}
        {concepts.length > 0 && (
          <ConceptSelector
            concepts={concepts}
            selectedConceptId={selectedConcept?.id || null}
            onSelectConcept={(c) => setSelectedConcept(c)}
            onGenerateImageLogo={(c) => {
              setSelectedConcept(c);
              handleGenerateImageLogo(c);
            }}
            onRegenerateConcepts={() => request && handleFormSubmit(request)}
            onIterateConcept={handleIterateConcept}
            isLoadingImage={isLoadingImage}
            isIterating={isIteratingConcepts}
          />
        )}

        {/* Studio Workspace Canvas & Animation Viewer */}
        {selectedConcept && request && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>3D Animation Studio Workspace</span>
              </h2>
              <span className="text-xs text-indigo-300 font-mono">
                {request.companyName} • Concept: {selectedConcept.title}
              </span>
            </div>

            <LogoViewer
              concept={selectedConcept}
              rasterImageUrl={rasterImageUrl}
              companyName={request.companyName}
              tagline={request.tagline}
              onGenerateHighResImage={(res) => handleGenerateImageLogo(selectedConcept, res)}
              isLoadingImage={isLoadingImage}
              onTriggerVeoVideo={handleTriggerVeoVideo}
              veoVideoState={veoVideoState}
              onOpenMockups={() => setShowMockups(true)}
              onOpenExport={() => setShowExport(true)}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} LogoCraft AI Studio. Powered by Gemini & Veo.</p>
          <div className="flex items-center space-x-4">
            <span>gemini-3-pro-image</span>
            <span>•</span>
            <span>veo-3.1-lite-generate-preview</span>
            <span>•</span>
            <span>gemini-3.6-flash</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {showMockups && selectedConcept && request && (
        <MockupStudio
          concept={selectedConcept}
          rasterImageUrl={rasterImageUrl}
          companyName={request.companyName}
          tagline={request.tagline}
          onClose={() => setShowMockups(false)}
        />
      )}

      {showExport && selectedConcept && request && (
        <ExportModal
          concept={selectedConcept}
          companyName={request.companyName}
          tagline={request.tagline}
          rasterImageUrl={rasterImageUrl}
          veoVideoUrl={veoVideoState.videoUrl}
          onClose={() => setShowExport(false)}
        />
      )}

      <HistoryDrawer
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        savedLogos={savedLogos}
        onSelectLogo={handleSelectHistoryLogo}
        onDeleteLogo={handleDeleteSavedLogo}
        onClearAll={() => saveLogosToStorage([])}
      />
    </div>
  );
}
