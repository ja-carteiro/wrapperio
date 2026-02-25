// app/page.tsx
'use client';

import { useState } from 'react';
import { Send, Loader2, Moon, Sun, Cat } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function AIWrapper() {
  const [headerPrompt, setHeaderPrompt] = useState('');
  const [userPrompt, setUserPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle Dark Mode function
  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;

    setIsLoading(true);
    setResponse('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ headerPrompt, userPrompt }),
      });

      const data = await res.json();
      
      if (data.error) {
        setResponse('Error: ' + data.error);
      } else {
        setResponse(data.result);
      }
    } catch (error) {
      setResponse('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto space-y-8 relative">
        
        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleDarkMode}
          className="absolute top-0 right-0 p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* App Title */}
        <header className="text-center">
          <Cat size={32} />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Wrapperio</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Configure the persona, then ask your question.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Section 1: Header / System Prompt */}
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-colors">
            <label htmlFor="headerPrompt" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              System Instructions (Prompt Header)
            </label>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
              Define how the AI should behave (e.g., "You are an expert copywriter. Be concise.")
            </p>
            <textarea
              id="headerPrompt"
              rows={3}
              value={headerPrompt}
              onChange={(e) => setHeaderPrompt(e.target.value)}
              className="w-full p-3 bg-transparent text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Enter system instructions here..."
            />
          </section>

          {/* Section 2: User Prompt & Send Button */}
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 transition-colors">
            <label htmlFor="userPrompt" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your Prompt
            </label>
            <div className="relative">
              <textarea
                id="userPrompt"
                rows={4}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                className="w-full p-3 pr-14 bg-transparent text-gray-900 dark:text-gray-100 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                placeholder="Type your message here..."
                required
              />
              
              <button
                type="submit"
                disabled={isLoading || !userPrompt.trim()}
                className="absolute bottom-3 right-3 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                aria-label="Send prompt"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </section>
        </form>

        {/* Output Section */}
        {response && (
          <section className="bg-blue-50 dark:bg-gray-800 p-6 rounded-xl border border-blue-100 dark:border-gray-700 transition-colors">
            <h2 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-3">AI Response:</h2>
            {/* Added dark:prose-invert to automatically adjust markdown colors for dark mode */}
            <div className="prose prose-blue dark:prose-invert max-w-none text-gray-800 dark:text-gray-200">
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          </section>
        )}

      </div>
    </main>
  );
}