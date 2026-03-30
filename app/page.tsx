'use client';
import { useState } from 'react';

const VIOLATION_TYPES = ['Financial Fraud / Accounting Scandal', 'Workplace Safety Violation', 'Environmental Violation', 'Healthcare Fraud (HIPAA, Medicare)', 'Data Privacy Breach / Cybersecurity', 'Government Contract Fraud', 'Securities / Stock Manipulation', 'Discrimination / Harassment Cover-Up', 'Bribery / Corruption', 'Product Safety Violation', 'Tax Evasion / Financial Crimes', 'Other Corporate Misconduct'];
const JURISDICTIONS = ['United States (Federal)', 'United States (State-specific)', 'European Union', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Other'];
const WHISTLEBLOWER_TYPES = ['Current Employee', 'Former Employee', 'Contractor / Vendor', 'Board Member / Executive', 'Shareholder / Investor', 'Anonymous Reporter', 'Government Official'];

export default function WhistleblowerGuide() {
  const [violation, setViolation] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [whistleblowerType, setWhistleblowerType] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!violation || !jurisdiction) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert in whistleblower law, corporate accountability, and legal protection for individuals reporting misconduct. Generate a comprehensive whistleblower complaint form and legal protection guide.

**Type of Violation:** ${violation}
**Jurisdiction:** ${jurisdiction}
**Your Role:** ${whistleblowerType || 'Current or former employee'}

Provide a detailed guide in markdown format:

## 📝 Whistleblower Complaint Form Template
A complete, fillable complaint document for ${violation} in ${jurisdiction}:
- Header and formal complaint title
- Complainant identification section
- Detailed description of the violation (factual, specific)
- Dates, locations, and persons involved
- Evidence and documentation available
- Chain of custody for evidence
- Declaration and signature section
- Instructions for filing

## 🛡️ Legal Protections Available
Whistleblower protections under ${jurisdiction} law:
- Anti-retaliation provisions
- Employment protection laws
- Whistleblower reward programs (Dodd-Frank, SEC, CFTC, IRS, qui tam)
- Confidentiality protections
- Anonymity options for reporters
- Statute of limitations

## 📋 Recommended Steps Before Reporting
Critical pre-reporting checklist for ${violation}:
- Document everything (dates, times, witnesses)
- Preserve evidence legally
- Understand internal reporting channels (if applicable)
- Consult with an attorney before reporting
- Secure personal files and records
- Understand your rights and risks

## 🏛️ Reporting Channels & Authorities
Where and how to report ${violation} in ${jurisdiction}:
- Internal compliance hotline (if company has one)
- Regulatory agencies (SEC, OSHA, EPA, etc.)
- Inspector General offices
- Hotline and whistleblower portals
- Congressional committees
- Media and journalists (with legal guidance)

## 💰 Financial Rewards for Whistleblowers
Financial incentive programs relevant to ${violation} in ${jurisdiction}:
- SEC Whistleblower Program (10-30% of sanctions over $1M)
- CFTC Whistleblower Program
- IRS Whistleblower Program (15-30% of recoverables over $2M)
- Qui tam / False Claims Act rewards
- State-level whistleblower rewards
- How awards are calculated and paid

## ⚠️ Risks and How to Protect Yourself
Real risks of whistleblowing and how to mitigate them:
- Retaliation risks (termination, demotion, harassment)
- Defamation and reputation risks
- Criminal exposure risks
- Legal costs
- How to protect yourself before, during, and after reporting

## 👨‍⚖️ Finding Legal Representation
How to find the right whistleblower attorney in ${jurisdiction}:
- Organizations specializing in whistleblower cases
- What questions to ask a potential attorney
- Contingency fee arrangements
- Attorney-client privilege for initial consultations

Format with clear markdown headers, bullet points, and emoji. Include a fillable complaint template form.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🔍</div>
          <h1 className="text-3xl font-bold text-orange-400 mb-2">AI Whistleblower Complaint & Legal Guide</h1>
          <p className="text-gray-400">Report misconduct with confidence — forms, legal protections, and financial rewards</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type of Violation</label>
              <select value={violation} onChange={e => setViolation(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select violation type...</option>
                {VIOLATION_TYPES.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Jurisdiction</label>
              <select value={jurisdiction} onChange={e => setJurisdiction(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select jurisdiction...</option>
                {JURISDICTIONS.map(j => <option key={j} value={j}>{j}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Your Role</label>
              <select value={whistleblowerType} onChange={e => setWhistleblowerType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select your role...</option>
                {WHISTLEBLOWER_TYPES.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <button onClick={generate} disabled={loading || !violation || !jurisdiction}
              className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🔍 Generate Whistleblower Guide'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-orange-300 mb-4">📄 Complaint Form & Guide</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your guide...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your whistleblower guide will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
