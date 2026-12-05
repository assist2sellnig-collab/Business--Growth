import React, { useState } from 'react';
import { LostOpportunity } from '../types';
import { Clock, RefreshCw, MessageCircle, Plus, CheckCircle2 } from 'lucide-react';

interface FollowUpRecoveryProps {
  lostOpportunities: LostOpportunity[];
  onAddLostOpportunity: (opp: LostOpportunity) => void;
  onRecoverOpportunity: (id: string, revenue: number) => void;
}

export const FollowUpRecovery: React.FC<FollowUpRecoveryProps> = ({
  lostOpportunities,
  onAddLostOpportunity,
  onRecoverOpportunity
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [productOrService, setProductOrService] = useState('');
  const [estimatedValue, setEstimatedValue] = useState(50000);
  const [lossReason, setLossReason] = useState('');
  const [objection, setObjection] = useState('');
  const [recoveryStrategy, setRecoveryStrategy] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newOpp: LostOpportunity = {
      id: 'lost-' + Date.now(),
      customerName,
      productOrService,
      estimatedValue: Number(estimatedValue),
      enquiryDate: new Date().toISOString().split('T')[0],
      lossReason,
      objection,
      recoveryStrategy: recoveryStrategy || "Offer flexible payment terms and bonus add-on.",
      recovered: false,
      actualRevenueRecovered: 0
    };

    onAddLostOpportunity(newOpp);
    setShowAddModal(false);
    setCustomerName('');
    setProductOrService('');
    setLossReason('');
    setObjection('');
    setRecoveryStrategy('');
    alert("Lost opportunity logged successfully for recovery!");
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
            <Clock className="w-4 h-4" />
            <span>Follow-up & Lost Opportunity Recovery Module</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Recover Lost Sales & Automated Follow-Up System
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Analyze why prospects didn't buy, deploy objection recovery strategies, and turn dead leads into cash.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Log Lost Opportunity</span>
        </button>
      </div>

      {/* Lost Opportunities List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Lost Sales Recovery Tracker</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lostOpportunities.map((opp) => (
            <div key={opp.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md">
                    Enquiry Date: {opp.enquiryDate}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    opp.recovered ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {opp.recovered ? 'Recovered Successfully' : 'Pending Recovery'}
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 text-base mb-1">{opp.customerName}</h4>
                <p className="text-xs text-blue-700 font-semibold mb-3">{opp.productOrService} &bull; ₦{opp.estimatedValue.toLocaleString()}</p>

                <div className="space-y-2 mb-4 text-xs">
                  <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                    <span className="font-bold text-red-900 block mb-0.5">🛑 Loss Reason:</span>
                    <p className="text-slate-700">{opp.lossReason}</p>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <span className="font-bold text-blue-900 block mb-0.5">💡 Recovery Strategy:</span>
                    <p className="text-slate-700">{opp.recoveryStrategy}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                {opp.recovered ? (
                  <span className="text-xs font-bold text-emerald-600 flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Recovered Revenue: ₦{opp.actualRevenueRecovered.toLocaleString()}
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      const rev = prompt("Enter actual revenue recovered from this customer (₦):", String(opp.estimatedValue));
                      if (rev) onRecoverOpportunity(opp.id, Number(rev));
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow transition-all"
                  >
                    Mark as Recovered &bull; Collect Cash
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Lost Opp Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Log Lost Opportunity for Recovery</h3>
            <p className="text-xs text-slate-500 mb-4">Record why a customer didn't buy to deploy recovery campaigns.</p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Mr. Segun Peters"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product or Service *</label>
                <input
                  type="text"
                  required
                  value={productOrService}
                  onChange={(e) => setProductOrService(e.target.value)}
                  placeholder="e.g. Custom Ankara Uniforms"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Deal Value (₦)</label>
                <input
                  type="number"
                  required
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Not Buying / Objection</label>
                <input
                  type="text"
                  required
                  value={lossReason}
                  onChange={(e) => setLossReason(e.target.value)}
                  placeholder="e.g. Price too high compared to open market competitor"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Recommended Recovery Strategy</label>
                <textarea
                  rows={2}
                  value={recoveryStrategy}
                  onChange={(e) => setRecoveryStrategy(e.target.value)}
                  placeholder="e.g. Offer flexible payment and free delivery..."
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
                  Save Lost Opportunity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
