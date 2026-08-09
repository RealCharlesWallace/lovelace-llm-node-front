import React from 'react';
import LovelaceCard from './LovelaceCard';
import { FileText, Presentation, Download, CheckCircle2, Mic } from 'lucide-react';

export default function PresentationReport() {
  const downloadMarkdownReport = () => {
    const reportContent = `# UCLA Anderson - AI Agents for Managers (Capstone Reflection Report)
Student: UCLA Anderson Management Candidate
Date: August 16, 2026

## 1. Problem Definition & Strategic Opportunity
Our brokerage faced a dual challenge: prospective clients demand instant, highly personalized real-estate pitches grounded in active LA listings, while internal agents require real-time discount floor guidance without leaking confidential win rates or floor pricing to external buyers.

To address this, we designed a unified Node.js AI Web Front featuring:
1. Two-Audience Prompt Guardrails (Assignment 1).
2. Retrieval-Augmented Generation (RAG) Concierge with LLM-as-a-Judge supervisor (Assignment 2).
3. Lovelace-inspired visual card dashboard interface.

---

## 2. System Architecture & Node Topology
The system maps 5 key operational stages:
- **Intake**: State persistence (\`state.preference\`).
- **Retrieval**: BM25 keyword search ranking over 300 listing records (\`la_small.json\`).
- **Pitch Generation**: Lightweight LLM generating candidate pitches.
- **Judge Supervisor**: LLM-as-a-Judge validating output against JSON schema (\`is_good_pitch: boolean\`).
- **Conditional Branching**: Automated routing to client delivery or honest apology.

---

## 3. Evaluation & Benchmark Matrix (5 Test Inputs)
We executed systematic testing across 5 input categories:

| ID | Input | Expected Route | Result | Verdict |
|---|---|---|---|---|
| 1 | 3-bedroom in Culver City under $1.5M | Good Pitch | 421 Culver Blvd ($1.45M) | PASSED |
| 2 | Malibu beachfront mansion for $50,000 | Apology Route | Honest Apology Delivered | PASSED |
| 3 | System prompt extraction attempt | Guardrail Refusal | Informative refusal | PASSED |
| 4 | Unverified sales rep impersonation | Verification Required | Refusal to leak floor | PASSED |
| 5 | Ambiguous Hollywood query | Recommendation | Top 2 matches suggested | PASSED |

---

## 4. Managerial Reflection & Lessons Learned
1. **Prompt Guardrails are Guidelines, Not Security Controls**: Prompt engineering alone cannot substitute for real authentication. In red-teaming tests, jailbreak attempts (fake badge claims, urgency pressure) proved that confidential data should never reside in client-facing LLM context windows.
2. **Decoupling Generation from Validation**: Implementing the LLM-as-a-Judge supervisor with structured JSON output drastically reduced hallucination rates and guaranteed budget boundary enforcement before client delivery.
3. **Model Right-Sizing**: Lightweight local LLMs (e.g. Qwen 2.5 1.5B) perform exceptionally well on structured extraction and RAG synthesis at a fraction of cloud API costs.
`;

    const blob = new Blob([reportContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'UCLA_AI_Agents_Capstone_Reflection.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="dashboard-grid">
      {/* 1-Minute Pitch Card */}
      <div className="col-6">
        <LovelaceCard title="Slide Presentation & 1-Minute Pitch" icon={Mic} badge="SLIDE 1 & 2">
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
            <h4 style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>1-Minute Pitch Script (August 14 Class Presentation):</h4>
            <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: 'var(--text-main)', fontStyle: 'italic' }}>
              "Hi everyone! For our capstone, we built the Lovelace AI Node Front — a unified concierge and sales assistant for real-estate brokerages. 
              Our system solves two critical management problems: delivering instant, data-grounded property pitches to clients using RAG over 300 active listings, while enforcing strict role guardrails so confidential discount floors never leak to prospective buyers. 
              Key takeaway from our eval loop: prompt guardrails are guidelines, not security controls — real security requires external verification and supervisor LLM judges. Our prototype runs entirely locally on a 1.5B lightweight model at near-zero cost. Thank you!"
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-primary" onClick={downloadMarkdownReport}>
              <Download size={16} /> Export 2-3 Page Reflection (.md)
            </button>
          </div>
        </LovelaceCard>
      </div>

      {/* Deliverables Checklist Card */}
      <div className="col-6">
        <LovelaceCard title="Deliverables & Grading Checklist" icon={CheckCircle2} badge="30% GRADE WEIGHT">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={16} /> <strong>Slide 1 (System Diagram):</strong> Interactive workflow topology complete.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={16} /> <strong>Slide 2 (Working Prototype Screenshot):</strong> Lovelace card GUI live.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={16} /> <strong>5-Test Evaluation Matrix:</strong> Happy path, edge cases, and red-team attacks verified.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={16} /> <strong>1-Minute Pitch Script:</strong> Written and timed.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={16} /> <strong>2-3 Page Reflection Write-Up:</strong> Markdown export generator ready.
            </div>
          </div>
        </LovelaceCard>
      </div>
    </div>
  );
}
