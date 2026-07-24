import React, { useState, useEffect, useRef } from 'react';
import { Send, Cpu, Sparkles } from 'lucide-react';
import { assistantAnswers } from '../data/mockData';

interface Message {
  sender: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

const presetAnswers = assistantAnswers;

export const AIDecisionAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      content: "System online. I am CityMind AI, your municipal decision support co-pilot. How can I assist in city coordination today?"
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

  // Simulated streaming text writer
  const streamResponse = (fullText: string) => {
    setMessages(prev => [...prev, { sender: 'assistant', content: '', isStreaming: true }]);
    
    let currentText = '';
    const words = fullText.split(' ');
    let wordIndex = 0;

    const interval = setInterval(() => {
      if (wordIndex >= words.length) {
        clearInterval(interval);
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          updated[lastIndex] = { sender: 'assistant', content: fullText, isStreaming: false };
          return updated;
        });
      } else {
        currentText += (wordIndex === 0 ? '' : ' ') + words[wordIndex];
        wordIndex++;
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          updated[lastIndex] = { sender: 'assistant', content: currentText, isStreaming: true };
          return updated;
        });
      }
    }, 45);
  };

  const handleSend = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', content: trimmed }]);
    setInputValue('');
    setIsThinking(true);

    // Simulate thinking delay
    setTimeout(() => {
      setIsThinking(false);
      
      // Look up preset answers or fallback
      let answer = presetAnswers[trimmed];
      if (!answer) {
        answer = `Checking mainframe databases for query: *"${trimmed}"*. Ambient sensors register nominal values across standard parameters. I recommend consulting the Operations Log under Sector A.`;
      }
      
      streamResponse(answer);
    }, 1200);
  };

  return (
    <div className="glass-card rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col h-[520px] overflow-hidden select-none">
      {/* Top Console Bar */}
      <div className="border-b border-white/5 bg-slate-950/40 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
          <span className="text-xs font-semibold tracking-tight text-white uppercase font-mono">Cognitive Copilot</span>
        </div>
        <span className="text-[10px] font-mono text-gray-500 uppercase">MODEL: CITYCORE-LLM-V4</span>
      </div>

      {/* Chat Messages Frame */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-xl p-3.5 text-xs md:text-sm font-sans leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-tr from-neon-blue to-neon-purple text-white shadow-md'
                  : 'glass-card border border-white/10 text-gray-200'
              }`}
            >
              {/* Parse headers/ticks in predefined responses */}
              <div className="space-y-1.5 font-sans whitespace-pre-line">
                {msg.content.split('\n').map((line, idx) => {
                  if (line.startsWith('###')) {
                    return <h4 key={idx} className="font-bold text-white text-sm mt-1">{line.replace('###', '')}</h4>;
                  }
                  if (line.startsWith('-')) {
                    return (
                      <div key={idx} className="flex items-start gap-1.5 ml-2">
                        <span className="text-neon-cyan">•</span>
                        <span>{line.substring(1)}</span>
                      </div>
                    );
                  }
                  return <p key={idx}>{line}</p>;
                })}
              </div>
              
              {/* Streaming caret indicator */}
              {msg.isStreaming && (
                <span className="inline-block w-1.5 h-3.5 bg-neon-cyan ml-1 animate-pulse align-middle" />
              )}
            </div>
          </div>
        ))}

        {/* Thinking Indicator Bubble */}
        {isThinking && (
          <div className="flex justify-start">
            <div className="glass-card border border-white/10 rounded-xl p-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-cyan animate-spin" />
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Computing Triage Matrix...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Panel */}
      {messages.length === 1 && !isThinking && (
        <div className="px-5 py-2 flex flex-wrap gap-2 justify-center border-t border-white/5 bg-slate-950/20">
          {Object.keys(presetAnswers).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-[10px] font-mono border border-white/10 rounded-lg px-3 py-2 bg-slate-900/40 hover:bg-neon-cyan/15 hover:border-neon-cyan/35 text-gray-400 hover:text-white transition-all cursor-pointer text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Message Input Form */}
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
