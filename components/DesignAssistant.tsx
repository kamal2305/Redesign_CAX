
import React, { useState } from 'react';

const DesignAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Welcome to CreateX. I am your AI Design Assistant. How can I help you visualize your dream space today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response }]);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'I am currently unavailable. Please contact our main office for expert consultation.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {isOpen ? (
        <div className="w-80 md:w-96 bg-white dark:bg-surface-dark border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          <div className="bg-primary p-4 flex justify-between items-center">
            <h3 className="text-background-dark font-bold uppercase tracking-widest text-xs">AI Design Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-background-dark hover:rotate-90 transition-transform">
              <span className="material-icons">close</span>
            </button>
          </div>
          <div className="h-64 md:h-80 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-primary text-background-dark rounded-br-none' 
                    : 'bg-gray-100 dark:bg-background-dark dark:text-gray-300 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-background-dark p-3 rounded-xl animate-pulse">
                  <span className="material-icons text-primary text-sm animate-spin">architecture</span>
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleSend} className="p-4 border-t border-gray-200 dark:border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-grow bg-transparent border-none focus:ring-0 text-sm dark:text-white"
            />
            <button type="submit" disabled={loading} className="text-primary hover:scale-110 transition-transform disabled:opacity-50">
              <span className="material-icons">send</span>
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-primary text-background-dark shadow-xl hover:shadow-2xl transition-all border border-white/20 group active:scale-90 flex items-center gap-2"
        >
          <span className="material-icons">architecture</span>
          <span className="hidden md:inline text-xs font-bold uppercase tracking-widest">Design AI</span>
        </button>
      )}
    </div>
  );
};

export default DesignAssistant;
