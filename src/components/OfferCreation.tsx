import React, { useState } from 'react';
import { BusinessOffer } from '../types';
import { Gift, ShieldCheck, Sparkles, Plus, HelpCircle } from 'lucide-react';

interface OfferCreationProps {
  offers: BusinessOffer[];
  onAddOffer: (offer: BusinessOffer) => void;
}

export const OfferCreation: React.FC<OfferCreationProps> = ({ offers, onAddOffer }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [category, setCategory] = useState('Retail and Wholesale Supermarket');
  const [uvp, setUvp] = useState('');
  const [coreOffer, setCoreOffer] = useState('');
  const [premiumOffer, setPremiumOffer] = useState('');
  const [entryLevelOffer, setEntryLevelOffer] = useState('');
  const [bundles, setBundles] = useState('');
  const [riskReversal, setRiskReversal] = useState('');
  const [pricingStrategy, setPricingStrategy] = useState('');

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const newOff: BusinessOffer = {
      id: 'off-' + Date.now(),
      category,
      uvp: uvp || "High quality service delivered on time with 100% satisfaction guarantee.",
      coreOffer: coreOffer || "Standard professional service package.",
      premiumOffer: premiumOffer || "VIP concierge service with priority delivery.",
      entryLevelOffer: entryLevelOffer || "Starter consultation package.",
      bundles: bundles || "Value bundle with free add-on.",
      riskReversal: riskReversal || "100% money-back guarantee.",
      pricingStrategy: pricingStrategy || "Value-based bundling pricing.",
      objectionResponses: [
        { objection: "Your price is too high.", response: "Our price includes premium quality and zero-stress delivery." },
        { objection: "How do I trust you?", response: "We offer pay-on-delivery for first orders and have verified reviews." }
      ]
    };

    onAddOffer(newOff);
    setShowAddModal(false);
    setUvp('');
    setCoreOffer('');
    setPremiumOffer('');
    setEntryLevelOffer('');
    setBundles('');
    setRiskReversal('');
    setPricingStrategy('');
    alert("De-commoditized business offer created successfully!");
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
            <Gift className="w-4 h-4" />
            <span>Offer Creation & De-Commoditization Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Irresistible Offers & Value-Based Pricing
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Stop competing solely on cheap price. Package unique value propositions, bundles, and risk-reversal guarantees that Nigerian customers love.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Offer</span>
        </button>
      </div>

      {/* Offers Grid */}
      <div className="space-y-6">
        {offers.map((off) => (
          <div key={off.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-lg">
                Category: {off.category}
              </span>
              <span className="text-xs font-semibold text-emerald-600 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1" /> De-commoditized Offer Architecture
              </span>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Unique Value Proposition (UVP):</h4>
              <p className="text-sm font-extrabold text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-200">
                "{off.uvp}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                <span className="text-xs font-bold text-blue-900 block mb-1">🥉 Entry-Level Offer</span>
                <p className="text-xs text-slate-700">{off.entryLevelOffer}</p>
              </div>

              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                <span className="text-xs font-bold text-indigo-900 block mb-1">🥈 Core Offer</span>
                <p className="text-xs text-slate-700">{off.coreOffer}</p>
              </div>

              <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                <span className="text-xs font-bold text-purple-900 block mb-1">🥇 Premium Offer</span>
                <p className="text-xs text-slate-700">{off.premiumOffer}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-700 block mb-1">🛡️ Risk-Reversal Guarantee:</span>
                <p className="text-xs text-slate-600">{off.riskReversal}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-700 block mb-1">📦 Product Bundles & Pricing Strategy:</span>
                <p className="text-xs text-slate-600">{off.bundles} &bull; {off.pricingStrategy}</p>
              </div>
            </div>

            {/* Objection Responses */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Customer Objection Handlers:</h4>
              <div className="space-y-2">
                {off.objectionResponses.map((obj, i) => (
                  <div key={i} className="bg-amber-50/60 p-3 rounded-xl border border-amber-200 text-xs">
                    <span className="font-bold text-amber-900 block mb-0.5">🛑 Objection: "{obj.objection}"</span>
                    <span className="text-slate-700"><strong className="text-slate-900">Response:</strong> {obj.response}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Offer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Create De-commoditized Offer</h3>
            <p className="text-xs text-slate-500 mb-4">Build high-value bundles and risk reversal guarantees.</p>

            <form onSubmit={handleCreateOffer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Business Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Unique Value Proposition (UVP) *</label>
                <textarea
                  rows={2}
                  required
                  value={uvp}
                  onChange={(e) => setUvp(e.target.value)}
                  placeholder="What makes your solution uniquely valuable and different from competitors?"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Entry-Level Offer</label>
                  <input
                    type="text"
                    value={entryLevelOffer}
                    onChange={(e) => setEntryLevelOffer(e.target.value)}
                    placeholder="Starter package"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Core Offer</label>
                  <input
                    type="text"
                    value={coreOffer}
                    onChange={(e) => setCoreOffer(e.target.value)}
                    placeholder="Main package"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Premium Offer</label>
                  <input
                    type="text"
                    value={premiumOffer}
                    onChange={(e) => setPremiumOffer(e.target.value)}
                    placeholder="VIP package"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Risk-Reversal Guarantee</label>
                <input
                  type="text"
                  value={riskReversal}
                  onChange={(e) => setRiskReversal(e.target.value)}
                  placeholder="e.g. 100% money-back guarantee or pay on delivery"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product Bundles</label>
                <input
                  type="text"
                  value={bundles}
                  onChange={(e) => setBundles(e.target.value)}
                  placeholder="e.g. Buy 2 items, get 1 free add-on"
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
                  Save Offer Architecture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
