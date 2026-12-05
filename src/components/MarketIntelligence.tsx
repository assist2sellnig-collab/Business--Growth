import React, { useState } from 'react';
import { AppSettings, MarketIntelligenceRecord } from '../types';
import { NIGERIAN_STATES, BUSINESS_CATEGORIES } from '../data/nigeriaData';
import { MapPin, Plus, Search, ShieldAlert, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

interface MarketIntelligenceProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  marketRecords: MarketIntelligenceRecord[];
  onAddRecord: (record: MarketIntelligenceRecord) => void;
  onRunOnlineAIResearch: () => void;
  isOnline: boolean;
}

export const MarketIntelligence: React.FC<MarketIntelligenceProps> = ({
  settings,
  setSettings,
  marketRecords,
  onAddRecord,
  onRunOnlineAIResearch,
  isOnline
}) => {
  const [selectedState, setSelectedState] = useState(settings.selectedState);
  const [selectedLga, setSelectedLga] = useState(settings.selectedLga);
  const [selectedCategory, setSelectedCategory] = useState(settings.selectedCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(settings.selectedSubcategory);
  const [cityInput, setCityInput] = useState(settings.selectedCity);

  // New offline research modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCity, setNewCity] = useState('');
  const [newOpsChallenge, setNewOpsChallenge] = useState('');
  const [newAcqIssue, setNewAcqIssue] = useState('');
  const [newPricingIssue, setNewPricingIssue] = useState('');
  const [evidenceType, setEvidenceType] = useState<MarketIntelligenceRecord['evidenceType']>('Field Observation');
  const [notes, setNotes] = useState('');

  const lgas = NIGERIAN_STATES[selectedState] || ["Municipal"];
  const subcategories = BUSINESS_CATEGORIES[selectedCategory] || ["General"];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(prev => ({
      ...prev,
      selectedState,
      selectedLga,
      selectedCity: cityInput || selectedLga,
      selectedCategory,
      selectedSubcategory
    }));
    alert("Location & Business Category updated successfully!");
  };

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity) return alert("Please enter city or town name.");
    
    const record: MarketIntelligenceRecord = {
      id: 'mi-' + Date.now(),
      state: selectedState,
      lga: selectedLga,
      city: newCity,
      category: selectedCategory,
      subcategory: selectedSubcategory,
      operationalChallenges: newOpsChallenge ? [newOpsChallenge] : ["High cost of diesel and power supply"],
      customerAcquisitionIssues: newAcqIssue ? [newAcqIssue] : ["High customer price sensitivity"],
      visibilityProblems: ["Poor Google Business Profile optimization"],
      pricingChallenges: newPricingIssue ? [newPricingIssue] : ["Exchange rate fluctuations"],
      trustIssues: ["Counterfeit product concerns"],
      competitionIssues: ["Oversaturated market"],
      retentionIssues: ["Low repeat purchase tracking"],
      distributionIssues: ["Logistics delay and traffic"],
      techGaps: ["Manual bookkeeping"],
      unmetNeeds: ["Reliable warranty and home delivery"],
      evidenceType,
      notes,
      dateAdded: new Date().toISOString().split('T')[0]
    };

    onAddRecord(record);
    setShowAddModal(false);
    setNewCity('');
    setNewOpsChallenge('');
    setNewAcqIssue('');
    setNewPricingIssue('');
    setNotes('');
    alert("New offline market research record saved successfully!");
  };

  const filteredRecords = marketRecords.filter(r => 
    r.state === selectedState && (r.category === selectedCategory || !selectedCategory)
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4" />
              <span>Nigerian Market Intelligence Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Location & Business Category Explorer
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Investigate operational bottlenecks, pricing friction, and customer acquisition challenges across all 36 Nigerian states and FCT.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Field Research / Interview</span>
            </button>
            {isOnline && (
              <button
                onClick={onRunOnlineAIResearch}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Run Gemini AI Live Research</span>
              </button>
            )}
          </div>
        </div>

        {/* Location & Category Selection Form */}
        <form onSubmit={handleSaveSettings} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">State (Nigeria)</label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                const firstLga = NIGERIAN_STATES[e.target.value]?.[0] || "Municipal";
                setSelectedLga(firstLga);
              }}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {Object.keys(NIGERIAN_STATES).map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Local Government Area (LGA)</label>
            <select
              value={selectedLga}
              onChange={(e) => setSelectedLga(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {lgas.map(lga => (
                <option key={lga} value={lga}>{lga}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">City / Town / Area</label>
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="e.g. Ikeja, Wuse 2, Onitsha"
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Business Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedSubcategory(BUSINESS_CATEGORIES[e.target.value]?.[0] || "General");
              }}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {Object.keys(BUSINESS_CATEGORIES).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg text-sm shadow transition-all"
            >
              Apply Filter
            </button>
          </div>

        </form>
      </div>

      {/* Market Research Findings List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">
            Market Intelligence Findings for {settings.selectedState} &bull; {settings.selectedCategory}
          </h3>
          <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
            {filteredRecords.length} Records Found
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h4 className="font-bold text-slate-800 text-base">No market research records for this exact filter yet.</h4>
            <p className="text-xs text-slate-500 mt-1 mb-4">Click below to record your offline field interview or observation.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-semibold"
            >
              Add First Field Observation
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredRecords.map((rec) => (
              <div key={rec.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md">
                      {rec.city}, {rec.state}
                    </span>
                    <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full flex items-center">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> {rec.evidenceType}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base mb-1">{rec.category} ({rec.subcategory})</h4>
                  <p className="text-xs text-slate-500 mb-4">{rec.notes}</p>

                  <div className="space-y-2 mb-4">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <p className="text-xs font-bold text-slate-700 mb-1">⚡ Top Operational Challenges:</p>
                      <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                        {rec.operationalChallenges.map((c, i) => <li key={i}>{c}</li>)}
                      </ul>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <p className="text-xs font-bold text-slate-700 mb-1">🛒 Customer Acquisition Friction:</p>
                      <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                        {rec.customerAcquisitionIssues.map((c, i) => <li key={i}>{c}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>Recorded: {rec.dateAdded}</span>
                  <span className="text-blue-600 font-semibold">Offline-First Verified</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Offline Research Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Record Offline Market Research / Interview</h3>
            <p className="text-xs text-slate-500 mb-4">Collect findings from business owners or customers without internet access.</p>

            <form onSubmit={handleCreateRecord} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">City / Town / Market Name *</label>
                <input
                  type="text"
                  required
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder="e.g. Computer Village Ikeja, Alaba Market, Wuse Market"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Operational Challenge Observed</label>
                <input
                  type="text"
                  value={newOpsChallenge}
                  onChange={(e) => setNewOpsChallenge(e.target.value)}
                  placeholder="e.g. High cost of diesel generator fuel"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer Acquisition Difficulty</label>
                <input
                  type="text"
                  value={newAcqIssue}
                  onChange={(e) => setNewAcqIssue(e.target.value)}
                  placeholder="e.g. Customers negotiating price below cost price"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Evidence Source Type</label>
                <select
                  value={evidenceType}
                  onChange={(e) => setEvidenceType(e.target.value as any)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="Verified Local Evidence">Verified Local Evidence</option>
                  <option value="Business Owner Interview">Business Owner Interview</option>
                  <option value="Customer Interview">Customer Interview</option>
                  <option value="Field Observation">Field Observation</option>
                  <option value="AI Hypothesis">AI Hypothesis</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Interview Notes & Observations</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Summarize key quotes from business owner..."
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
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
                  Save Research Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
