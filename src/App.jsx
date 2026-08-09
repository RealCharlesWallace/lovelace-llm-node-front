import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TwoAudienceLab from './components/TwoAudienceLab';
import PropertyConcierge from './components/PropertyConcierge';
import EvalSuite from './components/EvalSuite';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import PresentationReport from './components/PresentationReport';
import PocketLLM from './components/PocketLLM';
import BackgroundGame from './components/BackgroundGame';
import HelpModal from './components/HelpModal';
import { playClickSound } from './utils/audio';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('pocketllm'); // 'pocketllm' | 'assn1' | 'assn2' | 'assn3-eval' | 'architecture' | 'report'
  const [viewMode, setViewMode] = useState('client'); // 'client' (User facing) | 'debug' (Manager inspection)
  const [ollamaStatus, setOllamaStatus] = useState({ available: false, models: [] });
  const [selectedModel, setSelectedModel] = useState('qwen2.5:1.5b');
  const [turnCount, setTurnCount] = useState(0);
  const [costMeter, setCostMeter] = useState(0.0000);
  const [isHelpOpen, setIsHelpOpen] = useState(true); // Open on first load for onboarding

  useEffect(() => {
    fetch('/api/ollama/status')
      .then(res => res.json())
      .then(data => {
        setOllamaStatus(data);
        if (data.available && data.models.length > 0) {
          setSelectedModel(data.models[0].name);
        }
      })
      .catch(err => console.log('Ollama check failed', err));
  }, []);

  // Edge case: if user switches to client view while on a debug-only tab, the screen goes blank
  useEffect(() => {
    if (viewMode === 'client' && ['assn3-eval', 'architecture', 'report'].includes(activeTab)) {
      setActiveTab('pocketllm');
    }
  }, [viewMode, activeTab]);

  const handleTurnExecuted = (tokens, estimatedCost) => {
    setTurnCount(prev => prev + 1);
    setCostMeter(prev => prev + estimatedCost);
  };

  // Global UI Sound Effects for Immersive Experience
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Play a subtle pop sound if the user clicks any button, tab, or chip
      if (e.target.closest('button') || e.target.closest('.tab-btn') || e.target.closest('.preset-card-btn')) {
        playClickSound();
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <div className="app-container">
      <BackgroundGame />
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        viewMode={viewMode}
        setViewMode={setViewMode}
        ollamaStatus={ollamaStatus}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
        costMeter={costMeter}
        turnCount={turnCount}
      />

      {/* Funny AI Mascot Background Filler */}
      <img 
        src="/ai_bruin_mascot.jpg" 
        alt="AI Bruin Mascot"
        className="mascot-bg animate-float"
      />

      <main className="animate-slide-up stagger-2" style={{ marginTop: '0.5rem', position: 'relative', zIndex: 1 }}>
        {activeTab === 'pocketllm' && (
          <PocketLLM />
        )}

        {activeTab === 'assn1' && (
          <TwoAudienceLab 
            selectedModel={selectedModel}
            viewMode={viewMode}
            onTurnExecuted={handleTurnExecuted}
          />
        )}

        {activeTab === 'assn2' && (
          <PropertyConcierge 
            selectedModel={selectedModel}
            viewMode={viewMode}
            onTurnExecuted={handleTurnExecuted}
          />
        )}

        {viewMode === 'debug' && activeTab === 'assn3-eval' && (
          <EvalSuite 
            onTurnExecuted={handleTurnExecuted}
          />
        )}

        {viewMode === 'debug' && activeTab === 'architecture' && (
          <ArchitectureDiagram />
        )}

        {viewMode === 'debug' && activeTab === 'report' && (
          <PresentationReport />
        )}
      </main>

      {/* Floating Action Button for Help/Onboarding */}
      <button
        onClick={() => setIsHelpOpen(true)}
        className="animate-slide-up stagger-3"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-ucla-blue), var(--color-ucla-dark))',
          border: '2px solid var(--color-ucla-gold)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 8px 32px rgba(39, 116, 174, 0.6)',
          transition: 'all 0.3s ease',
          zIndex: 1000
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1) translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 209, 0, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1) translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(39, 116, 174, 0.6)';
        }}
      >
        <Sparkles size={28} />
      </button>

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
        setActiveTab={setActiveTab} 
      />
    </div>
  );
}
