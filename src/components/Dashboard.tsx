import React from 'react';
import { 
  AppSettings, 
  CRMLead, 
  PainPoint, 
  MarketIntelligenceRecord, 
  SalesAnalytics 
} from '../types';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  MapPin, 
  ArrowUpRight, 
  PlusCircle, 
  FileSpreadsheet,
  Zap,
  ShieldCheck
} from 'lucide-react';

interface DashboardProps {
  settings: AppSettings;
  leads: CRMLead[];
  painPoints: PainPoint[];
  marketRecords: MarketIntelligenceRecord[];
  analytics: SalesAnalytics;
  setActiveTab: (tab: string) => void;
  onOpenReport: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  settings,
  leads,
  painPoints,
  marketRecords,
  analytics,
  setActiveTab,
  onOpenReport
}) => {
  const criticalPainPoints = painPoints.filter(p => p.priority === 'Critical' || p.totalScore >= 80);
  const activeLeadsCount = leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost').length;

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-blue-700/20 rounded-l-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-blue-600/60 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-4 text-blue-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Offline-First Nigerian Business Growth System</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
            Empowering Growth in {settings.selectedState} ({settings.selectedLga})
          </h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
            Current Focus Category: <strong className="text-white underline decoration-blue-400">{settings.selectedCategory}</strong> &bull; {settings.selectedSubcategory}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('market')}
              className="bg-white text-blue-950 hover:bg-blue-50 px-4 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center space-x-2"
            >
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Explore Market Intelligence</span>
            </button>
            <button
              onClick={() => setActiveTab('crm')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center space-x-2 border border-blue-500"
            >
              <Users className="w-4 h-4" />
              <span>Manage CRM Pipeline ({activeLeadsCount} Leads)</span>
            </button>
            <button
              onClick={onOpenReport}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center space-x-2"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Generate Executive Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Active CRM Leads</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{activeLeadsCount}</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> Pipeline active
            </p>
          </div>
          <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Critical Pain Points</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{criticalPainPoints.length}</h3>
            <p className="text-xs text-amber-600 font-medium mt-1">High friction evaluated</p>
          </div>
          <div className="bg-amber-50 p-3 rounded-2xl text-amber-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Estimated Pipeline Value</p>
            <h3 className="text-2xl font-extrabold text-slate-900">
              ₦{leads.reduce((acc, l) => acc + (l.stage !== 'Lost' ? l.estimatedValue : 0), 0).toLocaleString()}
            </h3>
            <p className="text-xs text-blue-600 font-medium mt-1">Potential deal volume</p>
          </div>
          <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Market Research Files</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{marketRecords.length}</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">Offline verified</p>
          </div>
          <div className="bg-purple-50 p-3 rounded-2xl text-purple-600">
            <MapPin className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Content Split: Top Critical Pain Points & Recent CRM Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Critical Pain Points Box */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 text-lg">Top Market Pain Points</h3>
            </div>
            <button
              onClick={() => setActiveTab('painpoints')}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center"
            >
              View All ({painPoints.length}) &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {criticalPainPoints.slice(0, 3).map((pp) => (
              <div key={pp.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-slate-900 text-sm">{pp.title}</h4>
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full font-bold">
                    Score: {pp.totalScore}/100
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-2">{pp.description}</p>
                <div className="text-xs text-blue-700 font-medium flex items-center">
                  <span>Recommended: {pp.recommendedSolution}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent CRM Leads Box */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-lg">Active CRM Prospects</h3>
            </div>
            <button
              onClick={() => setActiveTab('crm')}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center"
            >
              Open Pipeline &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {leads.slice(0, 3).map((lead) => (
              <div key={lead.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">{lead.name}</h4>
                  <p className="text-xs text-slate-500">{lead.businessName} &bull; {lead.phone}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                    lead.stage === 'Won' ? 'bg-emerald-100 text-emerald-800' :
                    lead.stage === 'Offer Sent' ? 'bg-blue-100 text-blue-800' :
                    lead.stage === 'Negotiation' ? 'bg-purple-100 text-purple-800' :
                    'bg-slate-200 text-slate-800'
                  }`}>
                    {lead.stage}
                  </span>
                  <p className="text-xs font-bold text-slate-900 mt-1">₦{lead.estimatedValue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Growth Action Reminder */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 text-white p-3 rounded-2xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-blue-950 text-base">Ready to build your customer acquisition system?</h4>
            <p className="text-xs text-blue-800 mt-0.5">Use our offline Marketing Asset Generator & Offer Creation Engine to de-commoditize your business today.</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('marketing')}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-xs shadow transition-all text-center"
          >
            Generate Marketing Copy &rarr;
          </button>
        </div>
      </div>

    </div>
  );
};
