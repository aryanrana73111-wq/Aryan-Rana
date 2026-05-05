import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  MessageSquare, 
  Settings, 
  TrendingUp, 
  ShieldCheck, 
  History,
  Trash2,
  Terminal,
  Brain,
  Plus,
  Image as ImageIcon,
  X as CloseIcon,
  Zap,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { getChatSession } from "@/services/geminiService";

interface Message {
  role: "user" | "model";
  text: string;
  image?: string; // base64 image string for UI display
}

const SUGGESTED_PROMPTS = [
  "Explain this chart setup",
  "Analyze current market structure",
  "Calculate risk for a BTC long",
  "What is a fair value gap?",
  "Refine my trading plan",
];

const STORAGE_KEY = "lumina_chat_history";
const INITIAL_MSG: Message = { 
  role: "model", 
  text: "Greetings, Fellow Trader. I am Lumina Core Intelligence—your dedicated elite market strategist. How has your trading journey been today? I'm here to analyze your setups, review your risk, or simply discuss your path to mastery." 
};

export default function AiChatbot() {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [INITIAL_MSG];
  });
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const chatSession = useRef<any>(null);

  useEffect(() => {
    chatSession.current = getChatSession();
  }, []);

  // Persist messages to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage({
          data: (reader.result as string).split(",")[1],
          mimeType: file.type,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if ((!input.trim() && !selectedImage) || isLoading) return;

    const userMessage = input.trim();
    const currentImage = selectedImage;
    
    setInput("");
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    setMessages(prev => [...prev, { 
      role: "user", 
      text: userMessage || "Analyze this trading image.",
      image: currentImage ? `data:${currentImage.mimeType};base64,${currentImage.data}` : undefined
    }]);
    setIsLoading(true);

    try {
      if (!chatSession.current) chatSession.current = getChatSession();
      
      let messageContent: any;
      if (currentImage) {
        messageContent = {
          parts: [
            { text: userMessage || "Please analyze this trading screenshot and explain the market context or why it resulted in this outcome." },
            { inlineData: { data: currentImage.data, mimeType: currentImage.mimeType } }
          ]
        };
      } else {
        messageContent = { message: userMessage };
      }

      const stream = await chatSession.current.sendMessageStream(messageContent);
      let fullText = "";
      
      // Add a placeholder for the model response
      setMessages(prev => [...prev, { role: "model", text: "" }]);
      
      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          fullText += text;
          setMessages(prev => {
            const next = [...prev];
            next[next.length - 1] = { ...next[next.length - 1], text: fullText };
            return next;
          });
          scrollToBottom();
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: "model", text: "Apologies, an error occurred while processing your request. Please ensure your API key is correctly configured." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  const clearChat = () => {
    const resetMsg = [INITIAL_MSG];
    setMessages(resetMsg);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resetMsg));
    chatSession.current = getChatSession();
  };

  return (
    <div className="pt-24 pb-6 px-4 md:px-6 h-[calc(100vh-20px)] flex flex-col items-center">
      <div className="max-w-4xl w-full h-full flex flex-col overflow-hidden">
        
        {/* Chat UI */}
        <div className="flex flex-col bg-transparent relative border-x border-white/5 bg-black/10 flex-1 overflow-hidden">
          
          {/* Header centered */}
          <div className="p-6 border-b border-white/5 flex flex-col items-center gap-4 backdrop-blur-md bg-black/40 z-20 sticky top-0">
            <div className="flex items-center justify-between w-full">
              <div className="w-10 h-10 invisible" /> {/* Spacer */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-white to-emerald-400 flex items-center justify-center relative shadow-[0_0_30px_rgba(255,255,255,0.1)] ring-1 ring-white/10">
                <span className="text-black font-black text-2xl italic tracking-tighter">LM</span>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-black border border-white/10 rounded-full flex items-center justify-center">
                  <Zap size={10} className="text-yellow-400 fill-yellow-400" />
                </div>
              </div>
              <button 
                onClick={clearChat}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white/40 flex items-center justify-center hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all"
                title="Clear History"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="font-heading font-black text-white tracking-[0.2em] text-[10px] uppercase">Lumina Core Intelligence</div>
                <div className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[8px] font-black tracking-tighter text-emerald-400 italic">PLUS</div>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 w-full relative">
            <div className="p-4 md:p-8 space-y-8 max-w-4xl mx-auto pb-32">
              <AnimatePresence mode="popLayout">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "flex gap-4 max-w-full",
                      msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                    )}
                  >
                    <div className={cn(
                      "w-6 h-6 shrink-0 rounded-md flex items-center justify-center mt-1 bg-white/5 border border-white/10",
                      msg.role === "user" ? "text-white/20" : "text-white/60"
                    )}>
                      {msg.role === "user" ? <User size={12} /> : <span className="text-[8px] font-black">LM</span>}
                    </div>
                    
                    <div className={cn(
                      "w-full text-sm leading-relaxed transition-all duration-300",
                      msg.role === "user" ? "text-right text-white/90" : "text-white/80"
                    )}>
                      {msg.image && (
                        <div className={cn(
                          "mb-4 rounded-xl overflow-hidden border border-white/10 bg-black/20 max-w-[400px]",
                          msg.role === "user" ? "ml-auto" : "mr-auto"
                        )}>
                          <img src={msg.image} alt="User upload" className="max-w-full h-auto max-h-64 object-contain" />
                        </div>
                      )}
                      <div className="prose prose-invert max-w-none">
                        {msg.text.split('\n').map((line, i) => (
                          <p key={i} className={cn(i > 0 && "mt-4 font-body")}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isLoading && messages[messages.length-1]?.text === "" && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="flex gap-4 max-w-full"
                >
                  <div className="w-6 h-6 shrink-0 rounded-md bg-white/5 border border-white/10 text-white/40 flex items-center justify-center mt-1">
                    <span className="text-[8px] font-black">LM</span>
                  </div>
                  <div className="flex gap-1.5 items-center py-2">
                    <div className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1 h-1 bg-white/40 rounded-full animate-bounce" />
                    <span className="text-[10px] text-white/20 font-black uppercase tracking-widest ml-2 italic">Lumina AI is thinking...</span>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-6 bg-black/40 backdrop-blur-xl border-t border-white/5 relative">
            <div className="max-w-4xl mx-auto space-y-4">
              
              {/* Quick Prompts */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <Sparkles size={14} className="text-white/20 shrink-0" />
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handlePromptClick(prompt)}
                    className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Image Preview Container */}
              <AnimatePresence>
                {selectedImage && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative inline-block"
                  >
                    <div className="rounded-2xl overflow-hidden border border-white/20 bg-white/5 aspect-video w-32 relative group">
                      <img 
                        src={`data:${selectedImage.mimeType};base64,${selectedImage.data}`} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                      />
                      <button 
                        onClick={removeSelectedImage}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <CloseIcon size={12} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="relative group">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*"
                />
                
                <div className="relative flex items-end gap-2 bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:border-white/20 transition-colors">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-12 w-12 rounded-xl shrink-0 text-white/40 hover:text-white hover:bg-white/5"
                  >
                    <Plus size={20} />
                  </Button>
                  
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit();
                      }
                    }}
                    placeholder="Query Lumina core intelligence..."
                    className="flex-1 min-h-[48px] max-h-[200px] bg-transparent border-none focus:ring-0 placeholder:text-white/20 text-md py-3 resize-none"
                    rows={1}
                  />
                  
                  <div className="flex items-center gap-2 mb-1 mr-1">
                    <Button 
                      type="submit" 
                      disabled={(!input.trim() && !selectedImage) || isLoading}
                      className="h-10 w-10 md:w-auto md:px-6 rounded-xl bg-white text-black hover:bg-neutral-200"
                    >
                      <span className="hidden md:inline mr-2">Send</span>
                      <Send size={16} />
                    </Button>
                  </div>
                </div>
                
                <div className="mt-2 flex justify-end">
                   <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/5 border border-white/5 text-[9px] uppercase font-bold text-white/20">
                    <MessageSquare size={10} /> Enter to send
                  </div>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
