import React, { useState } from 'react';
import { BusinessDiagnosisItem } from '../types';
import { Stethoscope, CheckCircle2, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';

interface BusinessDiagnosisProps {
  diagnosisItems: BusinessDiagnosisItem[];
  onUpdateDiagnosis: (items: BusinessDiagnosisItem[]) => void;
}

export const BusinessDiagnosis: React.FC<BusinessDiagnosisProps> = ({ diagnosisItems, onUpdateDiagnosis }) => {
  const [items, setItems] = useState<BusinessDiagnosisItem[]>(diagnosisItems);

  const handleScoreChange = (id: string, newScore: number) => {
    const updated = items.map(item => item.id === id ? { ...item, score: newScore } : item);
    setItems(updated);
    onUpdateDiagnosis(updated);
  };

  const overallScore = Math.round(items.reduce((acc, i) => acc + i.score, 0) / items.length);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
            <Stethoscope className="w-4 h-4" />
            <span>Business Diagnosis & Health Assessment Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            11-Point Business Bottleneck Assessment
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Evaluate your business across visibility, positioning, offer quality, sales conversion, follow-up, and retention.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 px-6 py-3 rounded-2xl text-center">
          <span className="text-xs font-semibold text-blue-700 block uppercase">Overall Health Score</span>
          <span className="text-2xl font-extrabold text-blue-900">{overallScore} / 10</span>
        </div>
      </div>

      {/* Diagnosis Items List */}
      <div className="grid grid-cols-1 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-bold text-slate-900 text-base">{item.category}</h3>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  item.score >= 7 ? 'bg-emerald-100 text-emerald-800' :
                  item.score >= 5 ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  Score: {item.score}/10
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-3">{item.bottleneckSummary}</p>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-700 block mb-1">🛠️ Recommended Action Steps:</span>
                <ul className="list-disc list-inside text-xs text-slate-600 space-y-1">
                  {item.recommendedActions.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full md:w-64 bg-slate-50 p-4 rounded-xl border border-slate-200 shrink-0">
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Rate Performance (1-10): <span className="text-blue-600 text-sm font-extrabold">{item.score}</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={item.score}
                onChange={(e) => handleScoreChange(item.id, Number(e.target.value))}
                className="w-full accent-blue-600 mb-2"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <span>Critical Bottleneck</span>
                <span>World-Class</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
