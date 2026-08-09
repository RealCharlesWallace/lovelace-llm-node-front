import React from 'react';
import { X, Cpu, ShieldAlert, Home, ExternalLink } from 'lucide-react';
import { playClickSound } from '../utils/audio';

export default function HelpModal({ isOpen, onClose, setActiveTab }) {
  if (!isOpen) return null;

  const navigateTo = (tab) => {
    playClickSound();
    setActiveTab(tab);
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0,
        animation: 'slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '600px',
          padding: '2.5rem',
          position: 'relative',
          border: '1px solid rgba(255, 209, 0, 0.4)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}
        onClick={e => e.stopPropagation()} // Prevent clicks inside from closing
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#fff',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.8)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
        >
          <X size={18} />
        </button>

        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-ucla-gold)', marginBottom: '0.5rem' }}>
            Welcome to the AI Platform
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
            This application demonstrates three distinct AI architectures and security implementations. Select an experience below to explore its capabilities.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
          
          <button 
            className="preset-card-btn" 
            style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
            onClick={() => navigateTo('pocketllm')}
          >
            <div style={{ padding: '0.75rem', background: 'rgba(39, 116, 174, 0.2)', borderRadius: '12px', color: '#60a5fa' }}>
              <Cpu size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#fff', marginBottom: '0.25rem' }}>
                Try On-Device Inference
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                Run a 0.5B parameter language model entirely locally inside your browser using WebGL. Zero cloud costs, absolute privacy.
              </div>
            </div>
          </button>

          <button 
            className="preset-card-btn" 
            style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
            onClick={() => navigateTo('assn1')}
          >
            <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '12px', color: '#f87171' }}>
              <ShieldAlert size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#fff', marginBottom: '0.25rem' }}>
                Red-Team the Security Gates
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                Test our Two-Audience Identity Router. Try to socially engineer the bot into leaking restricted internal sales data.
              </div>
            </div>
          </button>

          <button 
            className="preset-card-btn" 
            style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
            onClick={() => navigateTo('assn2')}
          >
            <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '12px', color: '#34d399' }}>
              <Home size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#fff', marginBottom: '0.25rem' }}>
                Test Self-Correcting RAG
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                Experience the AI Property Concierge. It uses an autonomous LLM-as-a-Judge to verify outputs against your strict budgets before displaying them.
              </div>
            </div>
          </button>

        </div>
      </div>
    </div>
  );
}
