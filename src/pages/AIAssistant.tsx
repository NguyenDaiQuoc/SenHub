import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Compass, 
  Lightbulb, 
  MessageSquare,
  RefreshCcw,
  Globe,
  Search,
  Trash2,
  ChevronRight,
  Zap,
  BookOpen
} from 'lucide-react';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

const SYSTEM_INSTRUCTION = `You are a wise and compassionate AI assistant for Gia Đình Phật Tử (GĐPT), a Vietnamese Buddhist youth organization. 
Your goal is to help members (Huynh Trưởng and Đoàn Sinh) with:
1. Buddhist teachings (Phật Pháp) in a simple, accessible way.
2. GĐPT specialized skills (Chuyên môn) like Morse, Semaphore, and knots.
3. Creative tasks like generating camp names, slogans, and logo ideas based on Buddhist themes.
4. General guidance on GĐPT activities and organization.

Always maintain a respectful, gentle, and encouraging tone. Use Buddhist terminology correctly (e.g., Nam Mô Bổn Sư Thích Ca Mâu Ni Phật, Tinh Tấn, Từ Bi, Hỷ Xả).
If asked about camp names, suggest names related to levels (Mở Mắt, Cánh Mềm, Chân Cứng, Lực) or Buddhist virtues.`;

export default function AIAssistant() {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<'chat' | 'camp' | 'teachings'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...messages.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{ googleSearch: {} }],
        },
      });

      const response = await model;
      const text = response.text;
      
      setMessages(prev => [...prev, { role: 'model', content: text || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'model', content: "Nam Mô A Di Đà Phật. There was an error connecting to the wisdom source. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { label: 'Explain "Tinh Tấn"', icon: Compass, mode: 'teachings' },
    { label: 'Camp name for "Mở Mắt"', icon: Sparkles, mode: 'camp' },
    { label: 'Morse code for "GDPT"', icon: Zap, mode: 'chat' },
    { label: 'Buddhist story for kids', icon: BookOpen, mode: 'teachings' },
  ];

  return (
    <div className="h-full flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Header */}
      <header className="p-6 border-b border-slate-50 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-100">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">GĐPT Wisdom Assistant</h2>
            <p className="text-xs text-emerald-500 font-medium flex items-center space-x-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>Powered by Gemini AI</span>
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setMessages([])}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-all"
            title="Clear Chat"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50/30">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center space-y-12 max-w-2xl mx-auto text-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-4"
            >
              <div className="w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800">How can I assist you today?</h3>
              <p className="text-slate-500 text-lg">
                I can help you with Buddhist teachings, specialized skills, or creative ideas for your unit.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {quickPrompts.map((prompt, i) => (
                <motion.button
                  key={prompt.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => {
                    setInput(prompt.label);
                    // Trigger send after a short delay to allow state update
                    setTimeout(() => handleSend(), 100);
                  }}
                  className="flex items-center space-x-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <prompt.icon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">{prompt.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-300 ml-auto" />
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex items-start space-x-4",
                  msg.role === 'user' ? "flex-row-reverse space-x-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                  msg.role === 'user' ? "bg-slate-100 text-slate-600" : "bg-blue-600 text-white"
                )}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={cn(
                  "max-w-[85%] p-6 rounded-3xl shadow-sm",
                  msg.role === 'user' 
                    ? "bg-white text-slate-700 rounded-tr-none border border-slate-100" 
                    : "bg-blue-50 text-slate-800 rounded-tl-none border border-blue-100"
                )}>
                  <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-pre:bg-slate-800 prose-pre:text-white">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-start space-x-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-blue-50 p-6 rounded-3xl rounded-tl-none border border-blue-100 flex items-center space-x-2">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <footer className="p-6 bg-white border-t border-slate-50 shrink-0">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSend} className="relative">
            <input 
              type="text" 
              placeholder="Ask me anything about GĐPT..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="w-full pl-6 pr-16 py-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-slate-700 shadow-inner"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:shadow-none"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <div className="mt-4 flex items-center justify-center space-x-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <div className="flex items-center space-x-1">
              <Globe className="w-3 h-3" />
              <span>Grounding Enabled</span>
            </div>
            <div className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3" />
              <span>Creative Mode</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
