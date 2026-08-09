import React from 'react';
import LovelaceCard from './LovelaceCard';
import { Layers, Database, Cpu, Gavel, GitBranch, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ArchitectureDiagram() {
  return (
    <div className="dashboard-grid">
      <div className="col-12">
        <LovelaceCard title="Assignment 3 — Slide 1: End-to-End System Architecture Diagram" icon={Layers} badge="CAPSTONE DIAGRAM">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>Multi-Node RAG, Guardrail & Supervisor Topology</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Complete dataflow architecture powering the Lovelace Property Concierge & Dual-Audience Guardrail System.
            </p>
          </div>

          {/* Graphical Node Canvas */}
          <div style={{
            background: '#040711',
            border: '1px solid var(--border-glow)',
            borderRadius: 'var(--radius-md)',
            padding: '2rem',
            boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              
              {/* Box 1: Intake & State */}
              <div style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid var(--primary)', borderRadius: 'var(--radius-sm)', padding: '1rem', width: '200px', textAlign: 'center' }}>
                <MessageSquare size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>1. Intake & State</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Start → Ask User<br/>
                  Set State (preference)
                </div>
              </div>

              <ArrowRight style={{ color: 'var(--primary)' }} />

              {/* Box 2: RAG Retrieval */}
              <div style={{ background: 'rgba(129, 140, 248, 0.1)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-sm)', padding: '1rem', width: '200px', textAlign: 'center' }}>
                <Database size={24} style={{ color: 'var(--accent)', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>2. RAG Engine</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  la_small.json (300 chunks)<br/>
                  BM25 / Top-K Search
                </div>
              </div>

              <ArrowRight style={{ color: 'var(--accent)' }} />

              {/* Box 3: LLM Pitch Writer */}
              <div style={{ background: 'rgba(236, 72, 153, 0.1)', border: '1px solid var(--pink)', borderRadius: 'var(--radius-sm)', padding: '1rem', width: '200px', textAlign: 'center' }}>
                <Cpu size={24} style={{ color: 'var(--pink)', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>3. Pitch Writer</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Lightweight LLM<br/>
                  Prompt + RAG Hits
                </div>
              </div>

              <ArrowRight style={{ color: 'var(--pink)' }} />

              {/* Box 4: LLM-as-a-Judge */}
              <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--warning)', borderRadius: 'var(--radius-sm)', padding: '1rem', width: '200px', textAlign: 'center' }}>
                <Gavel size={24} style={{ color: 'var(--warning)', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>4. Judge Supervisor</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  JSON Schema Evaluator<br/>
                  is_good_pitch: boolean
                </div>
              </div>

              <ArrowRight style={{ color: 'var(--warning)' }} />

              {/* Box 5: Branch End Outcomes */}
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', borderRadius: 'var(--radius-sm)', padding: '1rem', width: '200px', textAlign: 'center' }}>
                <GitBranch size={24} style={{ color: 'var(--success)', marginBottom: '0.5rem' }} />
                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>5. Branch Router</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  True → Send Pitch<br/>
                  False → Apology Route
                </div>
              </div>

            </div>
          </div>

          {/* Architecture Components Table */}
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>Component Specifications</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.85rem' }}>Data & RAG Layer</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Grounds property recommendations in 300 verified LA listing chunks. Uses BM25 keyword matching with budget penalty filtering.
                </p>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.85rem' }}>Supervisor Judge Layer</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Decouples presentation from validation. Structured JSON boolean routing prevents hallcinations or bad budget fits from reaching clients.
                </p>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.85rem' }}>Two-Audience Guardrails</strong>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Single system prompt governing public prospects vs. internal sales reps. Red-teaming tests reveal prompt boundary limits.
                </p>
              </div>
            </div>
          </div>
        </LovelaceCard>
      </div>
    </div>
  );
}
