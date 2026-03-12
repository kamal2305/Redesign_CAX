import React, { useState, useEffect, useRef } from 'react';

interface Message {
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const QUICK_REPLIES = [
  "What services do you offer?",
  "How do I start a project?",
  "What's your design process?",
  "Can you help with renovations?",
  "What areas do you serve?",
];

const SESSION_KEY = 'createx_chat_session';

const DesignAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    // Load session from localStorage
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
        } catch (e) {
          console.error('Failed to parse chat session:', e);
        }
      }
    }
    return [{ 
      role: 'ai' as const, 
      text: 'Welcome to CreateX. I am your AI Design Assistant. How can I help you visualize your dream space today?',
      timestamp: new Date()
    }];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  const [messageCount, setMessageCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Persist messages to sessionStorage
  useEffect(() => {
    if (messages.length > 1) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setShowNotification(false);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Rate limiting: max 10 messages per minute
  useEffect(() => {
    const timer = setInterval(() => {
      setMessageCount(0);
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleSend = async (messageText?: string) => {
    const text = messageText || input;
    if (!text.trim() || loading) return;

    // Rate limiting check
    if (messageCount >= 10) {
      setMessages(prev => [...prev, {
        role: 'ai',
        text: "You're sending messages too quickly. Please wait a moment before trying again.",
        timestamp: new Date()
      }]);
      return;
    }

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text, timestamp: new Date() }]);
    setLoading(true);
    setMessageCount(prev => prev + 1);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response, timestamp: new Date() }]);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'I am currently unavailable. Please contact our main office for expert consultation at +91 7358362016.',
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    handleSend(reply);
  };

  const handleNewConversation = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setMessages([{
      role: 'ai',
      text: 'Welcome to CreateX. I am your AI Design Assistant. How can I help you visualize your dream space today?',
      timestamp: new Date()
    }]);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {isOpen ? (
        <div className="noise-panel flex max-h-[620px] w-80 flex-col overflow-hidden rounded-[28px] border border-charcoal/10 bg-white shadow-[0_28px_70px_rgba(3,7,24,0.18)] animate-fade-in md:w-96 dark:border-white/10 dark:bg-surface-dark">
          {/* Header */}
          <div className="flex items-center justify-between bg-[linear-gradient(135deg,#D4AF37_0%,#E8C547_100%)] p-4">
            <div className="flex items-center gap-3">
              <span className="material-icons text-background-dark">architecture</span>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-background-dark">AI Design Assistant</h3>
                <span className="text-background-dark/70 text-[10px]">Powered by Gemini</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleNewConversation}
                className="text-background-dark/70 hover:text-background-dark transition-colors p-1"
                title="New Conversation"
              >
                <span className="material-icons text-lg">refresh</span>
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-background-dark hover:rotate-90 transition-transform"
              >
                <span className="material-icons">close</span>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 min-h-[220px] max-h-[360px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${m.role === 'user' ? '' : 'flex gap-2'}`}>
                  {m.role === 'ai' && (
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="material-icons text-primary text-sm">smart_toy</span>
                    </div>
                  )}
                  <div>
                    <div className={`p-3 rounded-xl text-sm ${
                      m.role === 'user' 
                        ? 'rounded-br-none bg-charcoal text-white dark:bg-primary dark:text-background-dark' 
                        : 'rounded-bl-none bg-[#f5f7fb] text-charcoal dark:bg-background-dark dark:text-gray-300'
                    }`}>
                      {m.text}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 block">
                      {formatTime(m.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex gap-2">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="material-icons text-primary text-sm animate-pulse">smart_toy</span>
                  </div>
                  <div className="bg-gray-100 dark:bg-background-dark p-3 rounded-xl">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 2 && !loading && (
            <div className="px-4 pb-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Quick Questions</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_REPLIES.slice(0, 3).map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply)}
                    className="rounded-full bg-[#f3f6fb] px-3 py-1.5 text-[10px] text-gray-600 transition-colors hover:bg-primary hover:text-background-dark dark:bg-background-dark dark:text-gray-300"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2 border-t border-gray-200 p-4 dark:border-white/10">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about design, services..."
              className="flex-grow rounded-full border-none bg-gray-50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:bg-background-dark dark:text-white"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading || !input.trim()} 
              className="p-2 rounded-full bg-primary text-background-dark hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-icons text-lg">send</span>
            </button>
          </form>

          {/* Footer */}
          <div className="px-4 pb-3 text-center">
            <p className="text-[9px] text-gray-400">
              AI responses are for guidance only. <a href="/contact" className="text-primary hover:underline">Contact us</a> for detailed consultation.
            </p>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 rounded-full border border-white/20 bg-charcoal px-4 py-4 text-cream shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl active:scale-90 dark:bg-primary dark:text-background-dark"
        >
          {showNotification && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold animate-pulse">
              1
            </span>
          )}
          <span className="material-icons">architecture</span>
          <span className="hidden md:inline text-xs font-bold uppercase tracking-widest">Design AI</span>
        </button>
      )}
    </div>
  );
};

export default DesignAssistant;
