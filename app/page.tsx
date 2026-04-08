"use client";
import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!prompt) return alert("Please enter a description first!");
    
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate");
      }

      // Clean the code: Remove markdown blocks if the AI accidentally adds them
      const cleanCode = data.code.replace(/```html|```/g, "").trim();
      setCode(cleanCode);
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  // Function to download the generated code as an HTML file
  const downloadFile = () => {
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-black tracking-tight text-blue-600">
            AI Web Gen <span className="text-slate-400 text-2xl">v2.0</span>
          </h1>
          <p className="text-slate-500 text-lg">Turn your thoughts into a live website in seconds.</p>
        </div>

        {/* Input Card */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 space-y-4">
          <textarea 
            className="w-full p-4 rounded-xl border border-slate-300 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none text-lg"
            rows={3}
            placeholder="Describe your website (e.g. A modern sushi restaurant with a dark theme)..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          
          <div className="flex gap-3">
            <button 
              onClick={handleGenerate}
              className="flex-[3] bg-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-blue-300 transition-all active:scale-[0.98] shadow-lg shadow-blue-200"
              disabled={loading}
            >
              {loading ? "✨ AI is coding..." : "🚀 Generate Website"}
            </button>
            
            {code && (
              <button 
                onClick={downloadFile}
                className="flex-1 bg-emerald-500 text-white p-4 rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
              >
                📥 Download
              </button>
            )}
          </div>
        </div>

        {/* Preview Section */}
        {code && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex items-center justify-between mb-2 px-2">
              <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Live Preview</span>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              </div>
            </div>
            <div className="border-[8px] border-slate-800 shadow-2xl rounded-[2rem] overflow-hidden h-[700px] bg-white ring-4 ring-white">
              <iframe 
                srcDoc={code} 
                className="w-full h-full" 
                title="AI Preview"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}