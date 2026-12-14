"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getChatbotResponse } from "@/lib/chatbot";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I am Ezhil's digital assistant. Ask me anything about his qualifications, experience, project architecture, or career goals!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([
    "Top projects?",
    "Technical skills",
    "Study status / CGPA",
    "Contact Info"
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      const response = getChatbotResponse(textToSend);
      const botMsg: Message = {
        sender: "bot",
        text: response.message,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      
      if (response.suggestedPrompts) {
        setSuggestions(response.suggestedPrompts);
      } else {
        setSuggestions(["Show technical skills", "Tell me about his projects", "Get Email"]);
      }
    }, 800);
  };

  return (
    <>
      {/* Floating Circular Toggle Button */}
      <motion.button
        type="button"
        aria-label={isOpen ? "Close AI assistant chat" : "Open AI assistant chat"}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 p-3.5 sm:p-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-2xl transition-transform active:scale-95 cursor-pointer flex items-center justify-center border border-violet-400/20"
        whileHover={{ scale: 1.1 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />}
      </motion.button>

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-36 sm:bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-full max-w-sm h-[min(500px,calc(100vh-11rem))] flex flex-col rounded-2xl border border-white/10 bg-slate-950/85 shadow-2xl backdrop-blur-xl overflow-hidden glass-panel"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-violet-600/10 px-4 py-3.5 border-b border-white/5 select-none">
              <div className="p-1.5 rounded-full bg-violet-600/25">
                <Bot className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Ezhil&apos;s Assistant</h4>
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Online | AI Response
                </p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div className={`p-1.5 rounded-full h-8 w-8 flex items-center justify-center shrink-0 ${
                    msg.sender === "user" ? "bg-cyan-950 text-cyan-400" : "bg-violet-950 text-violet-400"
                  }`}>
                    {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-cyan-600 text-white rounded-tr-none"
                      : "bg-white/5 text-white/90 border border-white/5 rounded-tl-none"
                  }`}>
                    {msg.text.split("\n").map((line, lIdx) => (
                      <p key={lIdx} className={lIdx > 0 ? "mt-1.5" : ""}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[80%] mr-auto">
                  <div className="p-1.5 rounded-full h-8 w-8 flex items-center justify-center bg-violet-950 text-violet-400 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-3 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Marquee/Chips */}
            <div className="px-4 py-2 border-t border-white/5 flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap bg-black/10">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(sug)}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/5 hover:border-violet-500/50 hover:bg-violet-600/10 text-xs text-white/70 hover:text-white transition-all cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-center gap-2 border-t border-white/5 p-3 bg-slate-950/60"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim()}
                className="p-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
