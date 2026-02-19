
import React, { useState, useRef, useEffect } from 'react';
import { getOptimizationAdvice } from '../services/geminiService';
import { Message } from '../types';

const PipelineAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "System ready. How can I assist with your ETL architecture or pipeline performance today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const advice = await getOptimizationAdvice(input);
    const assistantMessage: Message = { role: 'assistant', text: advice };
    
    setMessages(prev => [...prev, assistantMessage]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
      <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-azure flex items-center justify-center text-white">
            <i className="fa-solid fa-microchip text-sm"></i>
          </div>
          <h3 className="text-white font-medium">Pipeline Intelligence</h3>
        </div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Advisory Service</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900 scroll-smooth">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
              m.role === 'user' 
              ? 'bg-azure text-white rounded-tr-none' 
              : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 border border-slate-700 text-slate-100 rounded-2xl rounded-tl-none px-4 py-2 text-sm flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your inquiry (e.g., 'Optimize Z-Order' or 'KQL for failures')..."
            className="flex-1 bg-slate-950 text-slate-200 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-azure transition-colors text-sm"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-azure hover:bg-blue-600 text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fa-solid fa-arrow-right px-2"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PipelineAdvisor;
