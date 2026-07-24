import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Cpu, Sparkles, Trash2, ShieldAlert } from 'lucide-react';
import { assistantAnswers } from '../../data/mockData';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
  cardType?: 'report' | 'waste' | 'emergency' | null;
}

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      sender: 'assistant',
      content: "System online. I am CityMind AI, your municipal decision support co-pilot. Select a preset command below or enter queries to begin diagnostics."
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const streamResponse = (fullText: string, cardType: Message['cardType']) => {
    const newMsgId = String(Math.random());
    setMessages(prev => [...prev, { id: newMsgId, sender: 'assistant', content: '', isStreaming: true }]);
    
    let currentText = '';
    const words = fullText.split(' ');
    let wordIndex = 0;

    const interval = setInterval(() => {
      if (wordIndex >= words.length) {
        clearInterval(interval);
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          updated[lastIndex] = { 
            id: newMsgId, 
            sender: 'assistant', 
            content: fullText, 
            isStreaming: false,
            cardType: cardType
          };
          return updated;
        });
      } else {
        currentText += (wordIndex === 0 ? '' : ' ') + words[wordIndex];
        wordIndex++;
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          updated[lastIndex] = { 
            id: newMsgId, 
            sender: 'assistant', 
            content: currentText, 
            isStreaming: true 
          };
          return updated;
        });
      }
    }, 40);
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages(prev => [...prev, { id: String(Math.random()), sender: 'user', content: trimmed }]);
    setInputValue('');
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      
      let answer = assistantAnswers[trimmed];
      let cardType: Message['cardType'] = null;

      if (trimmed.includes('report')) cardType = 'report';
      else if (trimmed.includes('waste')) cardType = 'waste';
      else if (trimmed.includes('emergency')) cardType = 'emergency';

      if (!answer) {
        answer = `Searching telemetry database for query: *"${trimmed}"*. Ambient grid lines report nominal values. I suggest running diagnostics on Sector 4 road lines.`;
      }

      streamResponse(answer, cardType);
    }, 1200);
  };

  const prompts = [
    "Which ward needs attention?",
    "Predict tomorrow traffic.",
    "Generate city report.",
    "Optimize waste collection.",
    "Generate emergency response."
  ];

  return (
    <div className="glass-card rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col h-[520px] overflow-hidden select-none">
      {/* HUD Header */}
      <div className="border-b border-white/5 bg-slate-950/40 px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-tight text-white uppercase font-mono">Cognitive Operations Workspace</span>
        </div>
        <span className="text-[9px] font-mono text-gray-500 uppercase">FEED: MAIN_FRAME_COGNITIVE</span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-xl p-3.5 text-xs md:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-tr from-neon-blue to-neon-purple text-white shadow-md'
                  : 'glass-card border border-white/10 text-gray-200 bg-slate-900/40'
              }`}
            >
              {/* Parse headers/bullets in answers */}
              <div className="space-y-1.5 font-sans whitespace-pre-line">
                {msg.content.split('\n').map((line, idx) => {
                  if (line.startsWith('###')) {
                    return <h4 key={idx} className="font-bold text-white text-xs md:text-sm mt-1">{line.replace('###', '')}</h4>;
                  }
                  if (line.startsWith('-')) {
                    return (
                      <div key={idx} className="flex items-start gap-1.5 ml-2 text-xs">
                        <span className="text-neon-cyan">•</span>
                        <span>{line.substring(1)}</span>
                      </div>
                    );
                  }
                  return <p key={idx} className="text-xs">{line}</p>;
                })}
              </div>

              {msg.isStreaming && (
                <span className="inline-block w-1.5 h-3.5 bg-neon-cyan ml-1 animate-pulse align-middle" />
              )}
            </div>

            {/* Dynamic Card attachments when stream finishes */}
            {!msg.isStreaming && msg.cardType && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2.5 w-full max-w-sm glass-card border border-neon-cyan/20 p-4 rounded-xl bg-slate-950/60"
              >
                {msg.cardType === 'report' && (
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-neon-cyan font-bold block">DYNAMIC MUNICIPAL DIAGNOSIS</span>
                    <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-center">
                      <div className="bg-white/5 p-2 rounded">
                        <span className="text-gray-500 block">HEALTH</span>
                        <span className="text-white font-bold">88/100</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded">
                        <span className="text-gray-500 block">TICKETS</span>
                        <span className="text-white font-bold">248</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded">
                        <span className="text-gray-500 block">ECO RATE</span>
                        <span className="text-white font-bold">81%</span>
                      </div>
                    </div>
                  </div>
                )}

                {msg.cardType === 'waste' && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="text-neon-cyan font-bold">AI DISPATCH DETECTIVE</span>
                      <span className="text-neon-green">ACTIVE</span>
                    </div>
                    <div className="text-[11px] text-gray-300 font-light flex items-center gap-2 px-2.5 py-1.5 bg-neon-cyan/5 border border-neon-cyan/20 rounded">
                      <Trash2 className="w-3.5 h-3.5 text-neon-cyan shrink-0" />
                      <span>Sanitation Unit #12 deployed to Civic Plaza.</span>
                    </div>
                  </div>
                )}

                {msg.cardType === 'emergency' && (
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-neon-orange font-bold block">EMERGENCY MITIGATION DISPATCH</span>
                    <div className="text-[11px] text-gray-300 font-light flex items-center gap-2 px-2.5 py-1.5 bg-neon-orange/5 border border-neon-orange/20 rounded">
                      <ShieldAlert className="w-3.5 h-3.5 text-neon-orange shrink-0" />
                      <span>Conduit valves isolated at Subway Tunnel A.</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

          </div>
        ))}

        {isThinking && (
          <div className="flex justify-start">
            <div className="glass-card border border-white/10 rounded-xl p-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-cyan animate-spin" />
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold">
                Executing cognitive query...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Prompts Row */}
      {messages.length === 1 && !isThinking && (
        <div className="px-5 py-2.5 flex flex-wrap gap-2 justify-center border-t border-white/5 bg-slate-950/20">
          {prompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-[10px] font-mono border border-white/10 rounded-lg px-3 py-1.5 bg-slate-900/40 hover:bg-neon-cyan/15 hover:border-neon-cyan/35 text-gray-400 hover:text-white transition-all cursor-pointer text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Chat Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputValue);
        }}
        className="p-4 border-t border-white/5 bg-slate-950/40 flex gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isThinking}
          placeholder="Ask AI Copilot for reports, predictive indices, or immediate dispatches..."
          className="flex-1 rounded-xl bg-slate-950/80 border border-white/10 focus:border-neon-cyan/50 focus:outline-none px-4 py-3 text-xs md:text-sm text-white placeholder-gray-600 transition-all font-sans"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isThinking}
          className={`p-3 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
            !inputValue.trim() || isThinking
              ? 'bg-white/5 text-gray-600'
              : 'bg-gradient-to-tr from-neon-cyan to-neon-blue text-black hover:opacity-95'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
