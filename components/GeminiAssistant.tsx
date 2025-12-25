
import React, { useState, useRef, useEffect } from 'react';
import { getDentalAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const GeminiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Namaste! I am your CloveCare Dental Assistant. How can I help you with your oral health today? \n\n*Tip: You can ask about tooth pain, Invisalign, or the cost of implants.*" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await getDentalAdvice(messages, text);
    
    setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    setIsLoading(false);
  };

  const quickPrompts = [
    "Sharp tooth pain",
    "Invisalign cost",
    "Painless RCT",
    "Kids checkup"
  ];

  return (
    <div className="bg-white rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden flex flex-col h-[600px] relative group">
      {/* Header */}
      <div className="bg-[#be202e] p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md">
              <i className="fas fa-user-doctor text-[#be202e] text-xl"></i>
            </div>
            <div>
              <h3 className="font-extrabold text-lg leading-none">CloveCare AI</h3>
              <span className="text-[10px] text-red-100 uppercase font-bold tracking-widest flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 bg-green-400 rounded-full shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
                Specialist Bot Active
              </span>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
            <i className="fas fa-info-circle"></i>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[90%] p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-none font-medium' 
                : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none font-normal'
            }`}>
              {msg.content.split('\n').map((line, i) => (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl border border-slate-100 flex gap-1.5 items-center shadow-sm">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="p-4 bg-white border-t border-slate-50 overflow-x-auto whitespace-nowrap custom-scrollbar flex gap-2">
        {quickPrompts.map((p, i) => (
          <button 
            key={i} 
            onClick={() => handleSend(p)}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:border-red-300 hover:text-red-600 transition-all shadow-sm"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-6 bg-white border-t border-slate-100">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your dental issue..."
            className="flex-1 bg-slate-100 border-none rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-red-500 transition-all outline-none"
          />
          <button 
            onClick={() => handleSend()}
            disabled={isLoading}
            className="w-14 h-14 bg-[#be202e] text-white rounded-2xl flex items-center justify-center hover:bg-[#a01b27] transition-all shadow-lg hover:shadow-red-200 disabled:bg-slate-300"
          >
            <i className="fas fa-paper-plane text-xl"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiAssistant;
