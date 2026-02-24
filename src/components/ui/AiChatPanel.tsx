import React, { useState, useRef, useEffect } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Bot, Send, Loader2, X, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface AiChatPanelProps {
  role: string;
  context: string;
}

export const AiChatPanel = ({ role, context }: AiChatPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    { role: 'ai', content: 'Xin chào! Tôi là RAI AI. Tôi có thể giúp gì cho bạn hôm nay?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, context, prompt: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Đã có lỗi xảy ra. Vui lòng thử lại.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-8 w-[400px] z-50"
          >
            <Card className="flex flex-col h-[600px] p-0 overflow-hidden border-slate-100 shadow-2xl rounded-2xl">
              <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Bot size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest">RAI Intelligence</p>
                    <p className="text-[10px] text-white/50 uppercase tracking-widest">Trợ lý ảo 24/7</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:opacity-70 transition-opacity">
                  <X size={20} />
                </button>
              </div>
              
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
                <AnimatePresence initial={false}>
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "max-w-[90%] p-4 text-sm leading-relaxed",
                        msg.role === 'user' 
                          ? "ml-auto bg-slate-900 text-white rounded-2xl rounded-tr-none" 
                          : "bg-slate-50 text-slate-700 rounded-2xl rounded-tl-none border-l-4 border-slate-900"
                      )}
                    >
                      {msg.content}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isLoading && (
                  <div className="flex gap-3 items-center text-slate-400 text-[10px] font-bold uppercase tracking-widest animate-pulse">
                    <Loader2 size={14} className="animate-spin" />
                    Đang phân tích dữ liệu...
                  </div>
                )}
              </div>

              <div className="p-6 bg-white border-t border-slate-100 flex gap-4">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Hỏi về thị trường, pháp lý hoặc dự án..."
                  className="flex-1 bg-transparent border-none text-sm focus:ring-0 outline-none placeholder:text-slate-300"
                />
                <button 
                  onClick={handleSend} 
                  disabled={isLoading} 
                  className="text-slate-900 hover:opacity-70 disabled:opacity-30 transition-opacity"
                >
                  <Send size={20} />
                </button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300",
          isOpen ? "bg-slate-900 text-white rotate-90" : "bg-brand-600 text-white hover:scale-110"
        )}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </>
  );
};
