'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const ChatbotWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hi! I am your art assistant. Ask me about artworks, artists, stationery, or navigating the site.',
    },
  ]);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener('open-chatbot', openHandler as EventListener);
    return () => window.removeEventListener('open-chatbot', openHandler as EventListener);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const reply = (text: string): string => {
    const t = text.toLowerCase();
    if (/(explore|gallery)/.test(t)) return 'You can explore artworks on the Explore page. Opening it for you…';
    if (/(artist|profile)/.test(t)) return 'Find artists under Artists and open their profiles from the card.';
    if (/(share|whatsapp|facebook|instagram|gmail)/.test(t)) return 'Use the share button on any artwork to share via WhatsApp, Gmail, Facebook, or Instagram.';
    if (/(stationery|suppl(ies|y)|buy)/.test(t)) return 'Shop premium supplies on the Stationery page. Want me to take you there?';
    if (/(help|hi|hello)/.test(t)) return 'I can help you find art, contact artists, and navigate. Try: “Show abstract art”.';
    return "I'm here to help with navigating the platform, artists, artworks, sharing, and stationery.";
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    const userMsg: ChatMessage = { id: Math.random().toString(36).slice(2), role: 'user', content: text };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(36).slice(2),
        role: 'assistant',
        content: reply(text),
      };
      setMessages((m) => [...m, assistantMsg]);
      if (/(explore|gallery)/i.test(text)) {
        window.location.href = '/explore';
      }
      if (/(stationery|suppl(ies|y)|buy)/i.test(text)) {
        window.location.href = '/stationery';
      }
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Toggle Button */}
      {!open && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg flex items-center justify-center"
          aria-label="Open chat"
        >
          <Bot className="w-6 h-6" />
        </motion.button>
      )}

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-[360px] max-w-[88vw] bg-gray-900/95 border border-purple-500/20 rounded-2xl shadow-2xl backdrop-blur-lg overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-900/70 border-b border-purple-500/20">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="text-white font-semibold">Art Assistant</div>
              </div>
              <button onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="max-h-80 h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`px-3 py-2 rounded-lg text-sm ${
                      m.role === 'user'
                        ? 'bg-purple-600/30 text-purple-100 border border-purple-500/30'
                        : 'bg-gray-800/70 text-gray-100 border border-gray-700/50'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-800/60 bg-gray-900/60">
              <div className="flex items-center space-x-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
                  placeholder="Ask something..."
                  className="flex-1 px-3 py-2 bg-gray-800/60 text-gray-200 rounded-lg border border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg"
                  aria-label="Send"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatbotWidget;

