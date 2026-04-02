/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, TrendingUp, ShieldAlert, BookOpen, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { researchCompany } from './lib/gemini';
import { ResearchResult } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await researchCompany(query);
      if (data.status === 'invalid' || data.status === 'not_found') {
        setError(data.message || "We couldn't find enough information for this company in our trusted sources. Please try a different ticker or company name.");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white w-5 h-5" />
            </div>
            <h1 id="app-title" className="text-xl font-bold tracking-tight text-slate-900">StockWise</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-slate-500">
            <span>Research Assistant</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span>Beginner Friendly</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 sm:text-5xl tracking-tight mb-4"
          >
            Smarter Research for <span className="text-indigo-600">Beginner Investors</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            We filter complex market data into clear, jargon-free summaries. 
            Get the insights you need without the technical noise.
          </motion.p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-16">
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter company name or ticker symbol (e.g. Apple or AAPL)"
              className="block w-full pl-11 pr-32 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm transition-all text-lg"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Research'}
            </button>
          </form>
          <p className="mt-3 text-center text-sm text-slate-500">
            Try searching for <button onClick={() => { setQuery('NVIDIA'); handleSearch(); }} className="text-indigo-600 hover:underline">NVIDIA</button>, <button onClick={() => { setQuery('Tesla'); handleSearch(); }} className="text-indigo-600 hover:underline">Tesla</button>, or <button onClick={() => { setQuery('Amazon'); handleSearch(); }} className="text-indigo-600 hover:underline">Amazon</button>.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-6 w-48 bg-slate-100 rounded animate-pulse"></div>
                    <div className="h-4 w-32 bg-slate-50 rounded animate-pulse"></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="h-12 bg-slate-50 rounded-lg animate-pulse"></div>
                  ))}
                </div>
              </div>
              <div className="text-center text-slate-500 animate-pulse font-medium">
                Scanning trusted sources: The Economist, Bloomberg, WSJ...
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4 max-w-2xl mx-auto"
            >
              <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-900 font-bold mb-1">Research Clarification Needed</h3>
                <p className="text-red-700 leading-relaxed">{error}</p>
              </div>
            </motion.div>
          )}

          {result && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Result Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 mb-2">
                        Research Summary
                      </span>
                      <h3 className="text-3xl font-bold text-slate-900">{result.companyName}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                      <ShieldAlert className="w-4 h-4 text-amber-500" />
                      <span>Educational Purpose Only</span>
                    </div>
                  </div>
                </div>

                {/* The 5x3 Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-8 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Feature</th>
                        <th className="px-8 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Analysis & Data</th>
                        <th className="px-8 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Why it Matters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {result.table?.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-8 py-6 font-bold text-slate-900 align-top w-1/4">
                            {row.feature}
                          </td>
                          <td className="px-8 py-6 text-slate-700 leading-relaxed align-top w-2/5">
                            {row.analysis}
                          </td>
                          <td className="px-8 py-6 text-slate-600 text-sm leading-relaxed align-top">
                            {row.whyItMatters}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {result.disclaimer && (
                  <div className="p-6 bg-amber-50 border-t border-amber-100 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    <p className="text-sm text-amber-800 italic">{result.disclaimer}</p>
                  </div>
                )}
              </div>

              {/* Sources Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 px-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" />
                  <h4 className="text-xl font-bold text-slate-900">Research Sources</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {result.sources?.map((source, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{source.name}</h5>
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {source.summary}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer Disclaimer */}
              <div className="max-w-2xl mx-auto text-center space-y-4 pt-12 border-t border-slate-200">
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Important Notice</p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  StockWise is a research tool designed for educational purposes. We are not financial advisors. 
                  Investing involves risk, including the possible loss of principal. Always consult with a qualified 
                  financial professional before making investment decisions.
                </p>
                <button 
                  onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setQuery(''); }}
                  className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Start New Research
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!loading && !result && !error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          >
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-indigo-600 w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Market Sentiment</h4>
              <p className="text-sm text-slate-500">Understand the "Current Vibe" of a company based on recent news and reports.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                <ShieldAlert className="text-indigo-600 w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Risk Analysis</h4>
              <p className="text-sm text-slate-500">Identify key risks in plain English without complex financial jargon.</p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="text-indigo-600 w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Verified Sources</h4>
              <p className="text-sm text-slate-500">All data is pulled from trusted sources like Bloomberg, WSJ, and The Economist.</p>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="py-12 border-t border-slate-200 mt-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center">
              <TrendingUp className="text-slate-400 w-4 h-4" />
            </div>
            <span className="font-bold text-slate-400">StockWise</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 StockWise Financial Research Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
