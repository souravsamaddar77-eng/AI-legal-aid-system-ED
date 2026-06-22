/**
 * JusticeAI — AI Legal Aid Chat Page
 * Main interface for legal consultations under NavLayout with session state
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import NavLayout from '@/components/nav-layout';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ChatPage() {
  const { accessToken, isAuthenticated } = useAuth();
  const router = useRouter();
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Array<{
    id: string;
    prompt: string;
    response?: string;
    followUpPrompts?: string[];
    isLoading?: boolean;
  }>>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check authentication on load
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load latest chat session and messages on startup
  useEffect(() => {
    const loadLatestSession = async () => {
      if (!accessToken) return;
      setIsHistoryLoading(true);
      try {
        const sessionsResponse = await fetch(`${API_BASE_URL}/api/v1/chat/sessions`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        });
        if (sessionsResponse.ok) {
          const sessions = await sessionsResponse.json();
          if (sessions && sessions.length > 0) {
            const latestSession = sessions[0];
            setActiveSessionId(latestSession.id);
            
            // Fetch messages for this session
            const msgsResponse = await fetch(`${API_BASE_URL}/api/v1/chat/sessions/${latestSession.id}/messages`, {
              headers: {
                'Authorization': `Bearer ${accessToken}`
              }
            });
            if (msgsResponse.ok) {
              const msgsData = await msgsResponse.json();
              const formattedMessages: any[] = [];
              let currentMsg: any = null;
              
              for (const m of msgsData) {
                if (m.role === 'user') {
                  currentMsg = {
                    id: m.id.toString(),
                    prompt: m.content,
                    isLoading: false
                  };
                  formattedMessages.push(currentMsg);
                } else if (m.role === 'assistant' && currentMsg) {
                  currentMsg.response = m.content;
                }
              }
              setMessages(formattedMessages);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load session history:', err);
      } finally {
        setIsHistoryLoading(false);
      }
    };

    loadLatestSession();
  }, [accessToken]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !accessToken || isSubmitting) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setIsSubmitting(true);

    // Add user message to chat
    const userMsgId = Math.random().toString(36).substr(2, 9);
    const userMsg = {
      id: userMsgId,
      prompt: userMessage,
      isLoading: true
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      let currentSessionId = activeSessionId;

      // 1. Create a session if none is active
      if (!currentSessionId) {
        const sessionResponse = await fetch(`${API_BASE_URL}/api/v1/chat/sessions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            title: userMessage.length > 30 ? userMessage.substring(0, 30) + '...' : userMessage
          })
        });

        if (!sessionResponse.ok) {
          throw new Error(`Failed to create session: ${sessionResponse.status}`);
        }

        const sessionData = await sessionResponse.json();
        currentSessionId = sessionData.id;
        setActiveSessionId(currentSessionId);
      }

      // 2. Send message to the session
      const response = await fetch(`${API_BASE_URL}/api/v1/chat/sessions/${currentSessionId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Update the last message with AI response
      setMessages(prev => {
        const updatedMessages = [...prev];
        const lastMsg = updatedMessages[updatedMessages.length - 1];
        if (lastMsg) {
          lastMsg.response = data.message;
          lastMsg.followUpPrompts = data.follow_up_prompts || [];
          lastMsg.isLoading = false;
        }
        return updatedMessages;
      });
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => {
        const updatedMessages = [...prev];
        const lastMsg = updatedMessages[updatedMessages.length - 1];
        if (lastMsg) {
          lastMsg.response = 'Sorry, I encountered an error communicating with the AI backend. Please check your connection and try again.';
          lastMsg.isLoading = false;
        }
        return updatedMessages;
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [inputValue, accessToken, isSubmitting, activeSessionId]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as React.FormEvent);
    }
  };

  const handleFollowUp = (prompt: string) => {
    setInputValue(prompt);
    setTimeout(() => {
      const textarea = document.querySelector('textarea');
      textarea?.focus();
    }, 100);
  };

  if (!isAuthenticated) {
    return null; // Redirect handled in useEffect
  }

  return (
    <NavLayout>
      <div className="flex flex-col h-[calc(100vh-4rem)] bg-primary-bg relative overflow-hidden">
        {/* Background Decorative Orbs */}
        <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 relative z-10 scrollbar-thin">
          <div className="max-w-4xl mx-auto">
            
            {/* Header / New Chat action */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-display">
                AI Legal Assistant
              </h1>
              {messages.length > 0 && (
                <button
                  onClick={() => {
                    setActiveSessionId(null);
                    setMessages([]);
                  }}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-xl border border-indigo-500/20 transition-all cursor-pointer"
                >
                  + New Consultation
                </button>
              )}
            </div>

            {isHistoryLoading ? (
              <div className="text-center py-20">
                <svg className="animate-spin h-8 w-8 text-indigo-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <p className="text-slate-400 text-sm">Loading conversation history...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-16 max-w-lg mx-auto space-y-4">
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 shadow-inner mb-2">
                  <span className="text-2xl">⚖️</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Describe your legal situation or ask about Indian Penal Code (IPC) sections, consumer rights, or court procedures. 
                </p>
                <div className="flex flex-wrap gap-2 justify-center pt-4">
                  <button onClick={() => handleFollowUp("What are my rights if stopped for a traffic violation in India?")} className="px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-xs text-slate-300 hover:text-white transition-all">
                    🚗 Traffic Rights
                  </button>
                  <button onClick={() => handleFollowUp("What is the difference between a cognizable and non-cognizable offense?")} className="px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-xs text-slate-300 hover:text-white transition-all">
                    📋 Offense Types
                  </button>
                  <button onClick={() => handleFollowUp("How do I draft a formal consumer complaint notice?")} className="px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/10 text-xs text-slate-300 hover:text-white transition-all">
                    🛍️ Consumer Grievance
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className="space-y-4">
                    {/* User message */}
                    <div className="flex justify-end">
                      <div className="bg-gradient-to-r from-accent-indigo to-accent-blue text-white px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[80%] text-sm sm:text-base shadow-glow-sm">
                        {msg.prompt}
                      </div>
                    </div>

                    {/* AI response */}
                    {msg.isLoading ? (
                      <div className="flex justify-start">
                        <div className="glass-card text-slate-text px-4 py-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm sm:text-base border border-white/5 flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse delay-75" />
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse delay-150" />
                          <span className="text-slate-400 text-xs font-semibold">AI is analyzing...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-start">
                        <div className="glass-card text-slate-text px-4 py-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm sm:text-base border border-white/5">
                          <div className="whitespace-pre-wrap leading-relaxed text-slate-200">
                            {msg.response}
                          </div>
                          {msg.followUpPrompts && msg.followUpPrompts.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-white/5">
                              <p className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-2">Suggested follow-ups:</p>
                              <div className="flex flex-col gap-1.5">
                                {msg.followUpPrompts.map((prompt, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => handleFollowUp(prompt)}
                                    className="text-left bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 hover:border-indigo-500/20 text-xs px-3.5 py-2 rounded-xl transition-all"
                                  >
                                    {prompt}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input area */}
        <div className="border-t border-white/[0.06] p-4 bg-primary-surface/40 backdrop-blur-xl relative z-10">
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto items-end">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a legal question or describe your situation..."
              className="flex-1 min-h-[60px] max-h-[160px] rounded-xl bg-white/[0.04] border border-white/[0.08] text-white px-4 py-3 focus:ring-1 focus:ring-accent-indigo focus:border-transparent resize-none placeholder:text-slate-muted text-sm outline-none transition-all"
              rows={1}
              disabled={isSubmitting}
            />
            <button
              type="submit"
              disabled={isSubmitting || !inputValue.trim()}
              className="px-5 py-3 h-[46px] bg-gradient-to-r from-accent-indigo to-accent-blue text-white rounded-xl hover:shadow-glow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center font-bold text-sm cursor-pointer"
            >
              {isSubmitting ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </NavLayout>
  );
}
