import React, { useState } from 'react';
import { CustomerPersona } from '../types';
import { Users, Plus, ShieldCheck, Heart, ShoppingBag, AlertCircle } from 'lucide-react';

interface BuyerIntelligenceProps {
  personas: CustomerPersona[];
  onAddPersona: (persona: CustomerPersona) => void;
}

export const BuyerIntelligence: React.FC<BuyerIntelligenceProps> = ({ personas, onAddPersona }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Retail and Wholesale Supermarket');
  const [demographics, setDemographics] = useState('');
  const [buyingBehavior, setBuyingBehavior] = useState('');
  const [motivationsStr, setMotivationsStr] = useState('');
  const [objectionsStr, setObjectionsStr] = useState('');
  const [frustrationsStr, setFrustrationsStr] = useState('');
  const [triggersStr, setTriggersStr] = useState('');
  const [priceSensitivity, setPriceSensitivity] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [competitorReasons, setCompetitorReasons] = useState('');

  const handleCreatePersona = (e: React.FormEvent) => {
    e.preventDefault();
    const newPers: CustomerPersona = {
      id: 'pers-' + Date.now(),
      category,
      name,
      demographics,
      motivations: motivationsStr ? motivationsStr.split(',').map(s => s.trim()) : ["Convenience", "Quality"],
      buyingBehavior,
      purchasingObjections: objectionsStr ? objectionsStr.split(',').map(s => s.trim()) : ["Price", "Trust"],
      frustrations: frustrationsStr ? frustrationsStr.split(',').map(s => s.trim()) : ["Delays", "Poor service"],
      buyingTriggers: triggersStr ? triggersStr.split(',').map(s => s.trim()) : ["Urgent need", "Discounts"],
      priceSensitivity,
      competitorReasons: competitorReasons || "Switches if competitor offers faster delivery."
    };

    onAddPersona(newPers);
    setShowAddModal(false);
    setName('');
    setDemographics('');
    setBuyingBehavior('');
    setMotivationsStr('');
    setObjectionsStr('');
    setFrustrationsStr('');
    setTriggersStr('');
    setCompetitorReasons('');
    alert("Customer Persona & Buyer Intelligence saved successfully!");
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            <span>Customer & Buyer Intelligence Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Customer Personas, Buying Behavior & Objections
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Understand your target Nigerian buyer's motivations, price sensitivity, and purchasing objections to craft irresistible offers.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Customer Persona</span>
        </button>
      </div>

      {/* Personas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {personas.map((pers) => (
          <div key={pers.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md">
                  {pers.category}
                </span>
                <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">
                  Price Sensitivity: {pers.priceSensitivity}
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-lg mb-1">{pers.name}</h3>
              <p className="text-xs text-slate-500 mb-4">{pers.demographics}</p>

              <div className="space-y-3 mb-4 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-700 block mb-1">🛍️ Buying Behavior:</span>
                  <p className="text-slate-600">{pers.buyingBehavior}</p>
                </div>

                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <span className="font-bold text-emerald-900 block mb-1">💚 Key Motivations:</span>
                  <div className="flex flex-wrap gap-1">
                    {pers.motivations.map((m, i) => (
                      <span key={i} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-xs font-medium">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                  <span className="font-bold text-red-900 block mb-1">🛑 Purchasing Objections:</span>
                  <div className="flex flex-wrap gap-1">
                    {pers.purchasingObjections.map((o, i) => (
                      <span key={i} className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-xs font-medium">
                        {o}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-slate-700">
                  <strong className="text-slate-900">Why they switch to competitors:</strong> {pers.competitorReasons}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Verified Buyer Persona</span>
              <span className="text-blue-600 font-semibold">Ready for Offer Creation</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Persona Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Create New Customer Persona</h3>
            <p className="text-xs text-slate-500 mb-4">Define your ideal Nigerian customer profile, buying behavior, and objections.</p>

            <form onSubmit={handleCreatePersona} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Persona Name / Description *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mrs. Ngozi (Corporate Executive & Mother)"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Demographics & Location</label>
                <input
                  type="text"
                  value={demographics}
                  onChange={(e) => setDemographics(e.target.value)}
                  placeholder="e.g. Age 30-45, Ikeja Lagos, Income ₦500k+"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Buying Behavior</label>
                <input
                  type="text"
                  value={buyingBehavior}
                  onChange={(e) => setBuyingBehavior(e.target.value)}
                  placeholder="e.g. Buys via WhatsApp on weekends, pays via instant transfer"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Motivations (comma separated)</label>
                <input
                  type="text"
                  value={motivationsStr}
                  onChange={(e) => setMotivationsStr(e.target.value)}
                  placeholder="Convenience, Quality, Speed, Safety"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Purchasing Objections (comma separated)</label>
                <input
                  type="text"
                  value={objectionsStr}
                  onChange={(e) => setObjectionsStr(e.target.value)}
                  placeholder="High delivery fee, Fear of fake items, Price"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price Sensitivity</label>
                  <select
                    value={priceSensitivity}
                    onChange={(e) => setPriceSensitivity(e.target.value as any)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="High">High (Strict budget)</option>
                    <option value="Medium">Medium (Balanced)</option>
                    <option value="Low">Low (Value-driven)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Why they switch to competitors</label>
                <input
                  type="text"
                  value={competitorReasons}
                  onChange={(e) => setCompetitorReasons(e.target.value)}
                  placeholder="e.g. Switched because competitor offered free delivery"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow"
                >
                  Save Persona
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
