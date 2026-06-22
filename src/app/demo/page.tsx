/**
 * JusticeAI — Interactive AI Chat Demo (Public Sandbox Dashboard)
 * Revised version with premium two-column dashboard layout and sandbox controls.
 */
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Pre-packaged high-quality mock responses for specific user keywords
const SCENARIOS = [
  {
    id: 'challan',
    title: 'Speeding Challan Dispute',
    icon: '🚗',
    desc: 'Motor Vehicles Act, Section 183',
    keywords: ['speed', 'challan', 'traffic', 'fine'],
    prompt: 'I received a traffic challan for speeding. What are my rights?',
    response: `Based on your traffic challan, here is the legal breakdown under Indian law:

**1. Applicable Section:** Motor Vehicles Act, Section 183 — Driving at excessive speed.

**2. Fine Structure:**
• First offence: ₹1,000 to ₹2,000 for light motor vehicles.
• Subsequent offences: ₹2,000 to ₹4,000 and potential suspension of driving license.

**3. Your Rights:**
• **Right to Evidence:** You can request photographic or video evidence from the speed gun camera.
• **Right to Contest:** You have the right to contest the challan in the virtual traffic court or physical court within 30 days.
• **Equipment Verification:** You can challenge the calibration certificate of the speed-measuring device (it must be certified within 1 year).

**4. Recommended Next Steps:**
1. Check the challan details (vehicle number, date, time) for errors.
2. Visit the e-challan website to view the photographic proof.
3. If the photo is unclear or incorrect, click "Dispute" on the portal.`,
    followUp: ['How do I file an online dispute?', 'What if the vehicle in the photo is not mine?', 'Can my license be suspended immediately?']
  },
  {
    id: 'fir',
    title: 'Police FIR Refusal',
    icon: '📋',
    desc: 'BNSS Section 173(4) Remedies',
    keywords: ['fir', 'police', 'complaint', 'arrest'],
    prompt: 'The police refuse to file my FIR. What can I do legally?',
    response: `If a police officer refuses to register your First Information Report (FIR) for a cognizable offence, you have several legal remedies under the Bharatiya Nagarik Suraksha Sanhita (BNSS) / CrPC:

**1. Written Representation to Superintendent (BNSS Sec 173(4) / CrPC Sec 154(3)):**
• Send the complaint in writing by registered post to the Superintendent of Police (SP) or Commissioner of Police.
• If they are satisfied that it discloses a cognizable offence, they will investigate it themselves or direct an officer to do so.

**2. Judicial Magistrate Complaint (BNSS Sec 223 / CrPC Sec 156(3) & 200):**
• You can file a private complaint directly before the Judicial Magistrate.
• The Magistrate has the power to order the police to register the FIR and investigate.

**3. Zero FIR:**
• If the police claim they do not have jurisdiction over the area where the crime occurred, they are still obligated to file a "Zero FIR" and transfer it to the correct station later. Refusal is a disciplinary offence.

**4. RTI / Legal Advice:**
• Log a complaint on the state police's online portal (e.g., West Bengal Police portal) to establish a digital paper trail.`,
    followUp: ['How do I draft a complaint to the SP?', 'What is a cognizable offence?', 'Can I file an FIR online?']
  },
  {
    id: 'rent',
    title: 'Tenant Eviction Threat',
    icon: '🏠',
    desc: 'Premises Tenancy Protection',
    keywords: ['rent', 'tenant', 'landlord', 'evict', 'agreement'],
    prompt: 'My landlord is trying to evict me without notice. What are my rights?',
    response: `Under the West Bengal Premises Tenancy Act and Indian Contract Act, tenants are strongly protected against arbitrary eviction:

**1. Notice Period:**
• The landlord must serve a formal written notice (typically 15 to 30 days depending on the tenancy agreement).
• You cannot be evicted during the active lease term unless you have breached specific clauses (e.g., non-payment of rent for 2+ months, causing structural damage).

**2. Illegal Eviction Remedies:**
• **Lockout/Utility Cut-off:** It is illegal for a landlord to cut off electricity, water, or lock you out. If they do, you can file a complaint with the Rent Controller or local police.
• **Injunction Suit:** You can file a civil suit for a "Permanent Injunction" to restrain the landlord from forcibly evicting you without following the due process of law.

**3. Next Steps:**
1. Review your registered Rent Agreement for the notice period clause.
2. Reply to any verbal threats with a written communication (email/WhatsApp) stating you require formal legal notice.
3. Keep records of all rent payments (bank statements/receipts).`,
    followUp: ['What if my lease agreement is expired?', 'How do I complain to the Rent Controller?', 'Can the landlord raise rent arbitrarily?']
  }
];

export default function DemoPage() {
  const [messages, setMessages] = useState<Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    followUp?: string[];
  }>>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to the **JusticeAI Demo Sandbox**! ⚖️

This is a public, interactive preview of our AI Legal Aid Assistant. You can test the interface and type any legal query below.

**Try asking about:**
• Traffic challans for speeding
• Police refusing to file an FIR
• Landlord-tenant eviction disputes

*Note: In the full version, you can upload documents (PDFs, images) for OCR analysis, retrieve draft notices, and connect with advocates.*`,
      followUp: [
        'I received a traffic challan for speeding. What are my rights?',
        'The police refuse to file my FIR. What can I do?',
        'My landlord is trying to evict me without notice.'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;

    // Add user message
    const userMsgId = Math.random().toString(36).substring(2, 9);
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', content: text }
    ]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and typing response
    setTimeout(() => {
      const query = text.toLowerCase();
      let matchedScenario = SCENARIOS.find((s) =>
        s.keywords.some((keyword) => query.includes(keyword)) ||
        text === s.prompt
      );

      let responseContent = '';
      let followUpPrompts: string[] = [];

      if (matchedScenario) {
        responseContent = matchedScenario.response;
        followUpPrompts = matchedScenario.followUp;
      } else {
        responseContent = `Thank you for testing the **JusticeAI Sandbox**! 

I detected your query: "${text}". 

In this public demo mode, we provide specialized templates for traffic, FIR, and tenancy issues (available in the sidebar or suggestions). In the full authenticated version, the AI uses advanced models (Claude 3.5 & Nvidia Llama 3.1) to:
• **Ingest & Scan Documents:** Read uploaded FIRs, challans, or contracts via OCR.
• **Contextual Reasoning:** Connect your issue with specific sections of the Indian Penal Code (IPC/BNS) and state laws.
• **Draft Legal Notices:** Generate customized dispute letters, RTI filings, and formal notices.
• **Secure Dashboard:** Save your consultation history and request advocate reviews.

To try the full experience, please sign in with one of our pre-configured accounts!`;
        followUpPrompts = ['Go to Sign In page', 'Tell me more about document uploads', 'Help with traffic challan'];
      }

      const assistantMsgId = Math.random().toString(36).substring(2, 9);
      setMessages((prev) => [
        ...prev,
        { id: assistantMsgId, role: 'assistant', content: responseContent, followUp: followUpPrompts }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(inputValue);
    }
  };

  // Format simple markdown bold and lists
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
      formatted = formatted.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-indigo-400 hover:underline">$1</a>');

      if (line.startsWith('•')) {
        return (
          <div key={i} className="flex items-start gap-2 ml-2 my-1">
            <span className="text-accent-teal mt-1.5 text-[8px]">●</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.slice(1).trim() }} />
          </div>
        );
      }

      if (/^\d+\./.test(line)) {
        return (
          <div key={i} className="flex items-start gap-2 ml-2 my-1">
            <span className="text-accent-blue font-bold text-sm">{line.match(/^\d+/)?.[0]}.</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^\d+\.\s*/, '') }} />
          </div>
        );
      }

      return (
        <p key={i} className={line === '' ? 'h-3' : 'my-1'}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </p>
      );
    });
  };

  return (
    <div className="h-screen flex flex-col bg-[#050816] text-white relative overflow-hidden font-sans">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Demo Header */}
      <header className="relative z-20 border-b border-white/[0.06] bg-[#050816]/75 backdrop-blur-md px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-indigo to-accent-blue flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="rgba(255,255,255,0.15)" />
                <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-lg font-bold font-display hidden sm:inline">
              Justice<span className="gradient-text">AI</span>
            </span>
          </Link>
          <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider">
            Demo Sandbox
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
            Back to Home
          </Link>
          <Link href="/login" className="btn-premium btn-primary !py-2 !px-4 text-xs font-semibold">
            Sign In / Register
          </Link>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-80 border-r border-white/[0.06] bg-[#0F172A]/20 p-6 space-y-6 overflow-y-auto flex-shrink-0">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Sandbox Console</h3>
            <div className="glass-card p-4 space-y-2 text-xs border border-white/5 bg-[#0F172A]/30">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Database:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  SQLite Active
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Auth Status:</span>
                <span className="text-indigo-400 font-semibold">Sandbox Guest</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">AI Model:</span>
                <span className="text-slate-300">Claude/Llama Mock</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">OCR Engine:</span>
                <span className="text-slate-300">Ready</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Test Scenarios</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Click a preset scenario below to load it into the assistant:</p>
            <div className="space-y-2">
              {SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleSend(s.prompt)}
                  className="w-full text-left p-3.5 bg-slate-900/40 hover:bg-indigo-500/10 border border-white/5 hover:border-indigo-500/20 rounded-xl transition-all duration-200 group cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{s.icon}</span>
                    <span className="text-xs font-bold text-white group-hover:text-indigo-400 transition-colors">{s.title}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors">{s.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 rounded-xl p-4 space-y-2">
              <h4 className="text-xs font-bold text-white">Need Full Features?</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Log in to scan documents, draft contracts, and get live legal analysis with LLMs.
              </p>
              <Link href="/login" className="block text-center w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors mt-2">
                Sign In Now
              </Link>
            </div>
          </div>
        </aside>

        {/* Chat Panel */}
        <main className="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-[#050816] to-[#0b0f24] relative">
          {/* Chat Messages */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 pb-28"
            style={{ scrollbarWidth: 'thin' }}
          >
            <div className="max-w-3xl mx-auto space-y-6">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 md:p-5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-accent-indigo to-accent-blue text-white rounded-tr-sm shadow-lg shadow-indigo-500/10 border border-white/5'
                          : 'glass-card text-slate-300 rounded-tl-sm border border-white/10 bg-[#0F172A]/40'
                      }`}
                    >
                      <div className="space-y-1">{formatText(msg.content)}</div>

                      {/* Suggestion Follow-Up Pills */}
                      {msg.role === 'assistant' && msg.followUp && msg.followUp.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                          <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Suggested Questions:</p>
                          <div className="flex flex-wrap gap-2">
                            {msg.followUp.map((prompt, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  if (prompt === 'Go to Sign In page') {
                                    window.location.href = '/login';
                                  } else {
                                    handleSend(prompt);
                                  }
                                }}
                                className="text-left text-xs bg-white/[0.03] hover:bg-indigo-500/10 text-slate-300 hover:text-white border border-white/5 hover:border-indigo-500/20 px-3.5 py-2 rounded-xl transition-all duration-200 cursor-pointer"
                              >
                                {prompt}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Simulated typing indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-start"
                  >
                    <div className="glass-card rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-1.5 border border-white/10 bg-[#0F172A]/40">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Panel (Fixed at bottom of chat panel) */}
          <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/[0.06] bg-[#050816]/80 backdrop-blur-xl px-4 py-4">
            <div className="max-w-3xl mx-auto relative flex items-center bg-[#0F172A]/85 border border-white/10 rounded-2xl focus-within:border-indigo-500/40 transition-colors shadow-2xl">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isTyping}
                placeholder="Ask anything or click a suggested question..."
                className="flex-1 bg-transparent py-4 pl-5 pr-14 text-sm text-white placeholder-slate-500 focus:outline-none disabled:opacity-50"
              />
              <button
                onClick={() => handleSend(inputValue)}
                disabled={isTyping || !inputValue.trim()}
                className="absolute right-3 w-10 h-10 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-blue flex items-center justify-center text-white hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
