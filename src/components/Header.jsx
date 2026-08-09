import React from 'react';
import { ShieldCheck, Database, BarChart3, Layers, FileText, Activity, Eye, Sliders } from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  viewMode,
  setViewMode,
  ollamaStatus, 
  selectedModel, 
  setSelectedModel,
  costMeter,
  turnCount
}) {
  return (
    <header className="lovelace-header animate-slide-right stagger-1">
      <div className="brand-section">
        <div className="brand-logo">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="brand-title">UCLA demo</h1>
          <div className="brand-subtitle">AI Concierge & Management Platform</div>
        </div>
      </div>

      <div className="header-controls">
        {/* Client View vs Debug View Toggle */}
        <div style={{
          display: 'flex',
          background: 'var(--color-chrome-2)',
          padding: '0.25rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--color-border)'
        }}>
          <button
            onClick={() => setViewMode('client')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: viewMode === 'client' ? 'var(--color-accent)' : 'transparent',
              color: viewMode === 'client' ? '#fff' : 'var(--color-text-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Eye size={14} /> Client View
          </button>

          <button
            onClick={() => setViewMode('debug')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: viewMode === 'debug' ? 'var(--color-cyan)' : 'transparent',
              color: viewMode === 'debug' ? '#fff' : 'var(--color-text-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.78rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <Sliders size={14} /> Debug View
          </button>
        </div>

        {viewMode === 'debug' && (
          <div className="model-select-wrapper">
            <select 
              className="model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
            >
              {ollamaStatus.available && ollamaStatus.models.length > 0 ? (
                ollamaStatus.models.map(m => (
                  <option key={m.name} value={m.name}>{m.name} (Local)</option>
                ))
              ) : (
                <>
                  <option value="qwen2.5:1.5b">Qwen 2.5 (1.5B Local)</option>
                  <option value="llama3.2:1b">Llama 3.2 (1B Local)</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash (Cloud API)</option>
                </>
              )}
            </select>
          </div>
        )}

        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
          Cost: <strong style={{ color: 'var(--color-telemetry)' }}>${costMeter.toFixed(4)}</strong>
        </div>
      </div>

      <nav className="lovelace-tabs">
        <button 
          className={`tab-btn ${activeTab === 'pocketllm' ? 'active' : ''}`}
          onClick={() => setActiveTab('pocketllm')}
        >
          <Activity size={16} /> UCLA demo
        </button>
        <button 
          className={`tab-btn ${activeTab === 'assn1' ? 'active' : ''}`}
          onClick={() => setActiveTab('assn1')}
        >
          <ShieldCheck size={16} /> Two-Audience Bot
        </button>
        <button 
          className={`tab-btn ${activeTab === 'assn2' ? 'active' : ''}`}
          onClick={() => setActiveTab('assn2')}
        >
          <Database size={16} /> RAG Concierge
        </button>
        {viewMode === 'debug' && (
          <>
            <button 
              className={`tab-btn ${activeTab === 'assn3-eval' ? 'active' : ''}`}
              onClick={() => setActiveTab('assn3-eval')}
            >
              <BarChart3 size={16} /> Eval Suite
            </button>
            <button 
              className={`tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
              onClick={() => setActiveTab('architecture')}
            >
              <Layers size={16} /> System Architecture
            </button>
            <button 
              className={`tab-btn ${activeTab === 'report' ? 'active' : ''}`}
              onClick={() => setActiveTab('report')}
            >
              <FileText size={16} /> Pitch & Reflection
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
