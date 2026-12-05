import React, { useState } from 'react';
import { PainPoint } from '../types';
import { AlertTriangle, Plus, Zap, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';

interface PainPointsEngineProps {
  painPoints: PainPoint[];
  onAddPainPoint: (painPoint: PainPoint) => void;
}

export const PainPointsEngine: React.FC<PainPointsEngineProps> = ({ painPoints, onAddPainPoint }) => {
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New pain point form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Retail and Wholesale Supermarket');
  const [frequency, setFrequency] = useState(4);
  const [severity, setSeverity] = useState(4);
  const [financialImpact, setFinancialImpact] = useState(5);
  const [urgency, setUrgency] = useState(4);
  const [willingnessToPay, setWillingnessToPay] = useState(4);
  const [existingSolutionDissatisfaction, setExistingSolutionDissatisfaction] = useState(4);
  const [currentSolutions, setCurrentSolutions] = useState('');
  const [whySolutionsFail, setWhySolutionsFail] = useState('');
  const [recommendedSolution, setRecommendedSolution] = useState('');

  const calculateScore = (f: number, s: number, fi: number, u: number, w: number, d: number) => {
    // Scoring model: Frequency 20%, Severity 20%, Financial Impact 20%, Urgency 15%, Willingness to pay 15%, Dissatisfaction 10%
    // Each input is 1-5. Max score is 5. We normalize to 100.
    const raw = (f * 0.20 + s * 0.20 + fi * 0.20 + u * 0.15 + w * 0.15 + d * 0.10);
    return Math.round((raw / 5) * 100);
  };

  const handleCreatePainPoint = (e: React.FormEvent) => {
    e.preventDefault();
    const totalScore = calculateScore(frequency, severity, financialImpact, urgency, willingnessToPay, existingSolutionDissatisfaction);
    
    let priority: PainPoint['priority'] = 'Moderate';
    if (totalScore >= 85) priority = 'Critical';
    else if (totalScore >= 75) priority = 'High-Priority';
    else if (totalScore >= 60) priority = 'Moderate';
    else priority = 'Low-Priority';

    const newPp: PainPoint = {
      id: 'pp-' + Date.now(),
      title,
      description,
      categories: [category],
      customerGroups: ["Business Owners", "Entrepreneurs"],
      frequency,
      severity,
      financialImpact,
      urgency,
      willingnessToPay,
      existingSolutionDissatisfaction,
      totalScore,
      currentSolutions: currentSolutions || "Manual makeshift methods",
      whySolutionsFail: whySolutionsFail || "Lack of robust systems and high operating costs",
      recommendedSolution: recommendedSolution || "Automated system and digital workflow",
      evidenceSource: "User Field Observation & Interview",
      confidenceLevel: "High",
      priority
    };

    onAddPainPoint(newPp);
    setShowAddModal(false);
    setTitle('');
    setDescription('');
    setCurrentSolutions('');
    setWhySolutionsFail('');
    setRecommendedSolution('');
    alert("High-friction pain point evaluated and added successfully!");
  };

  const filtered = filterPriority === 'All' 
    ? painPoints 
    : painPoints.filter(p => p.priority === filterPriority);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 font-semibold text-xs uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4" />
              <span>High-Friction Pain Point Discovery & Scoring Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Commercial Problem Analyzer & 100-Point Scoring Model
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Evaluates frequency (20%), severity (20%), financial impact (20%), urgency (15%), willingness to pay (15%), and solution dissatisfaction (10%).
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Discover & Score New Problem</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 flex items-center mr-2">
            <Filter className="w-3.5 h-3.5 mr-1" /> Filter Priority:
          </span>
          {['All', 'Critical', 'High-Priority', 'Moderate', 'Low-Priority'].map(p => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterPriority === p 
                  ? 'bg-blue-900 text-white shadow' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Pain Points Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((pp) => (
          <div key={pp.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                  pp.priority === 'Critical' ? 'bg-red-100 text-red-800 border border-red-200' :
                  pp.priority === 'High-Priority' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {pp.priority} &bull; Score: {pp.totalScore}/100
                </span>
                <span className="text-xs text-slate-500 font-medium">{pp.confidenceLevel} Confidence</span>
              </div>

              <h3 className="font-bold text-slate-900 text-base mb-2">{pp.title}</h3>
              <p className="text-xs text-slate-600 mb-4">{pp.description}</p>

              {/* Scoring breakdown */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl mb-4 text-xs">
                <div>
                  <span className="text-slate-500 block">Frequency:</span>
                  <strong className="text-slate-800">{pp.frequency}/5</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Financial Impact:</span>
                  <strong className="text-slate-800">{pp.financialImpact}/5</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Willingness to Pay:</span>
                  <strong className="text-slate-800">{pp.willingnessToPay}/5</strong>
                </div>
              </div>

              <div className="space-y-2 text-xs mb-4">
                <div className="text-slate-700">
                  <strong className="text-slate-900">Why Existing Solutions Fail:</strong> {pp.whySolutionsFail}
                </div>
                <div className="bg-emerald-50 text-emerald-900 p-3 rounded-xl border border-emerald-200">
                  <strong className="block font-bold mb-0.5 text-emerald-950">Recommended Solution:</strong>
                  {pp.recommendedSolution}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Source: {pp.evidenceSource}</span>
              <span className="text-blue-600 font-semibold">{pp.categories[0]}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Pain Point Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Discover & Score Business Problem</h3>
            <p className="text-xs text-slate-500 mb-4">Calculate market demand potential using our 100-point scoring algorithm.</p>

            <form onSubmit={handleCreatePainPoint} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Problem Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Excessive bank transaction charges and POS downtime"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Explanation *</label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain how this problem affects operations and revenue..."
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              {/* Sliders for Scoring */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Frequency (1-5): {frequency}</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={frequency}
                    onChange={(e) => setFrequency(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Severity (1-5): {severity}</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={severity}
                    onChange={(e) => setSeverity(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Financial Impact (1-5): {financialImpact}</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={financialImpact}
                    onChange={(e) => setFinancialImpact(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Willingness to Pay (1-5): {willingnessToPay}</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={willingnessToPay}
                    onChange={(e) => setWillingnessToPay(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Current Solutions Being Used</label>
                <input
                  type="text"
                  value={currentSolutions}
                  onChange={(e) => setCurrentSolutions(e.target.value)}
                  placeholder="e.g. Carrying cash or visiting bank ATM"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Why Existing Solutions Fail</label>
                <input
                  type="text"
                  value={whySolutionsFail}
                  onChange={(e) => setWhySolutionsFail(e.target.value)}
                  placeholder="e.g. Long ATM queues and cash scarcity"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Recommended Solution</label>
                <input
                  type="text"
                  value={recommendedSolution}
                  onChange={(e) => setRecommendedSolution(e.target.value)}
                  placeholder="e.g. Agent banking app with zero downtime"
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
                  Calculate Score & Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
