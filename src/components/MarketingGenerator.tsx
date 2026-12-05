import React, { useState } from 'react';
import { MarketingAsset, AppSettings } from '../types';
import { Megaphone, Copy, Sparkles, Check, Globe, RefreshCw } from 'lucide-react';

interface MarketingGeneratorProps {
  marketingAssets: MarketingAsset[];
  onAddAsset: (asset: MarketingAsset) => void;
  settings: AppSettings;
  isOnline: boolean;
}

export const MarketingGenerator: React.FC<MarketingGeneratorProps> = ({
  marketingAssets,
  onAddAsset,
  settings,
  isOnline
}) => {
  const [selectedType, setSelectedType] = useState<MarketingAsset['type']>('WhatsApp Promo');
  const [targetLang, setTargetLang] = useState<MarketingAsset['targetLanguage']>('Nigerian English');
  const [framework, setFramework] = useState<MarketingAsset['framework']>('AIDA');
  const [customPromptTopic, setCustomPromptTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPromptTopic) return alert("Please enter a product or promotional topic.");

    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.geminiApiKey,
          systemInstruction: `You are an elite Nigerian copywriter and business growth strategist. Write high-converting marketing copy in ${targetLang} using the ${framework} copywriting framework for a business in ${settings.selectedState}, Nigeria, operating in the ${settings.selectedCategory} category.`,
          prompt: `Write a compelling ${selectedType} about: ${customPromptTopic}. Make it persuasive, engaging, structured with emojis, and tailored for Nigerian buyers.`
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate copy');

      const newAsset: MarketingAsset = {
        id: 'mkt-' + Date.now(),
        title: `${selectedType} - ${customPromptTopic} (${targetLang})`,
        type: selectedType,
        framework,
        targetLanguage: targetLang,
        category: settings.selectedCategory,
        content: data.text
      };

      onAddAsset(newAsset);
      setCustomPromptTopic('');
      alert("AI Marketing Asset generated successfully!");
    } catch (err: any) {
      alert("Generation error: " + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
          <Megaphone className="w-4 h-4" />
          <span>Persuasive Marketing Asset Generator</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
          Generate High-Converting Copy for WhatsApp, Instagram, Facebook & TikTok
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Powered by AIDA, PAS, and Story-based copywriting frameworks in Nigerian English or Pidgin English.
        </p>
      </div>

      {/* Generator Form */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center">
          <Sparkles className="w-5 h-5 text-purple-600 mr-2" /> AI Copywriter Generator
        </h3>

        <form onSubmit={handleGenerateAI} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Asset Format Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="WhatsApp Promo">WhatsApp Broadcast Message</option>
                <option value="Instagram Post">Instagram Post / Caption</option>
                <option value="Facebook Ad">Facebook / Meta Ad Copy</option>
                <option value="TikTok Script">TikTok / Reel Video Script</option>
                <option value="Sales Letter">Sales Letter / Landing Page</option>
                <option value="Flyer Copy">Flyer / Billboard Text</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Language Tone</label>
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value as any)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="Nigerian English">Nigerian English (Professional & Warm)</option>
                <option value="Pidgin English">Pidgin English (Street Smart & Relatable)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Copywriting Framework</label>
              <select
                value={framework}
                onChange={(e) => setFramework(e.target.value as any)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="AIDA">AIDA (Attention, Interest, Desire, Action)</option>
                <option value="PAS">PAS (Problem, Agitation, Solution)</option>
                <option value="Before-After-Bridge">Before-After-Bridge</option>
                <option value="Story-Based">Story-Based Selling</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Product, Offer, or Promotional Topic *</label>
            <input
              type="text"
              required
              value={customPromptTopic}
              onChange={(e) => setCustomPromptTopic(e.target.value)}
              placeholder="e.g. Family Monthly Provision Bundle with free doorstep delivery in Lagos"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow transition-all flex items-center space-x-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating Copy with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Marketing Copy</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Generated Assets List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Saved Marketing Assets & Copy Library</h3>
        
        <div className="grid grid-cols-1 gap-4">
          {marketingAssets.map((asset) => (
            <div key={asset.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md">
                    {asset.type}
                  </span>
                  <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-2.5 py-1 rounded-md">
                    {asset.targetLanguage}
                  </span>
                  <span className="text-xs font-medium text-slate-500">Framework: {asset.framework}</span>
                </div>

                <button
                  onClick={() => handleCopy(asset.content, asset.id)}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors self-start sm:self-auto"
                >
                  {copiedId === asset.id ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy to Clipboard</span>
                    </>
                  )}
                </button>
              </div>

              <h4 className="font-bold text-slate-900 text-base mb-2">{asset.title}</h4>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed font-sans">
                {asset.content}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
