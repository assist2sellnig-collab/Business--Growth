import React, { useState } from 'react';
import { ActionPlan } from '../types';
import { CheckSquare, CheckCircle2, Circle, Clock, DollarSign, Wrench } from 'lucide-react';

interface GrowthActionPlanProps {
  actionPlans: ActionPlan[];
  onToggleComplete: (id: string) => void;
}

export const GrowthActionPlan: React.FC<GrowthActionPlanProps> = ({ actionPlans, onToggleComplete }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('All');

  const timeframes = ['All', 'Immediate (24 hrs)', '7-Day Growth Plan', '30-Day Growth Plan', '90-Day Strategy'];

  const filtered = selectedTimeframe === 'All' 
    ? actionPlans 
    : actionPlans.filter(a => a.timeframe === selectedTimeframe);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
              <CheckSquare className="w-4 h-4" />
              <span>Business Action Plan & Implementation Engine</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Immediate, 7-Day, 30-Day & 90-Day Growth Execution Plans
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Actionable steps tailored for Nigerian small businesses with required tools, cost estimates, and measurable KPIs.
            </p>
          </div>
        </div>

        {/* Timeframe filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 mr-2">Timeframe:</span>
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                selectedTimeframe === tf 
                  ? 'bg-blue-900 text-white shadow' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Action Plans List */}
      <div className="space-y-4">
        {filtered.map((ap) => (
          <div key={ap.id} className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${
            ap.completed ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
          }`}>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              
              <div className="flex items-start space-x-4 flex-1">
                <button
                  onClick={() => onToggleComplete(ap.id)}
                  className="mt-1 text-slate-400 hover:text-emerald-600 transition-colors shrink-0"
                >
                  {ap.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-300" />
                  )}
                </button>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-md">
                      {ap.timeframe}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center">
                      <DollarSign className="w-3.5 h-3.5 mr-0.5" /> Est. Cost: {ap.estimatedCost}
                    </span>
                  </div>

                  <h3 className={`font-bold text-base sm:text-lg ${
                    ap.completed ? 'line-through text-slate-400' : 'text-slate-900'
                  }`}>
                    {ap.action}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">Why it matters:</strong> {ap.whyItMatters}
                  </p>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
                    <strong className="block font-bold mb-0.5 text-slate-900">How to Implement:</strong>
                    {ap.howToImplement}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1 text-xs text-slate-500">
                    <span className="flex items-center bg-blue-50 text-blue-800 px-2 py-1 rounded">
                      <Wrench className="w-3.5 h-3.5 mr-1" /> Tools: {ap.toolsRequired}
                    </span>
                    <span className="flex items-center bg-purple-50 text-purple-800 px-2 py-1 rounded">
                      🎯 KPI: {ap.kpi}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
