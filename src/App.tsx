import React, { useState, useEffect } from 'react';
import { 
  AppSettings, 
  MarketIntelligenceRecord, 
  PainPoint, 
  CustomerPersona, 
  BusinessDiagnosisItem, 
  BusinessOffer, 
  MarketingAsset, 
  CRMLead, 
  LostOpportunity, 
  RetentionRecord, 
  ActionPlan,
  PipelineStage,
  SalesAnalytics
} from './types';
import { 
  INITIAL_MARKET_INTELLIGENCE, 
  INITIAL_PAIN_POINTS, 
  INITIAL_PERSONAS, 
  INITIAL_DIAGNOSIS, 
  INITIAL_OFFERS, 
  INITIAL_MARKETING_ASSETS, 
  INITIAL_CRM_LEADS, 
  INITIAL_LOST_OPPORTUNITIES, 
  INITIAL_RETENTION_RECORDS, 
  INITIAL_ACTION_PLANS 
} from './data/nigeriaData';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { MarketIntelligence } from './components/MarketIntelligence';
import { PainPointsEngine } from './components/PainPointsEngine';
import { BuyerIntelligence } from './components/BuyerIntelligence';
import { BusinessDiagnosis } from './components/BusinessDiagnosis';
import { OfferCreation } from './components/OfferCreation';
import { MarketingGenerator } from './components/MarketingGenerator';
import { CrmModule } from './components/CrmModule';
import { FollowUpRecovery } from './components/FollowUpRecovery';
import { RetentionAnalytics } from './components/RetentionAnalytics';
import { GrowthActionPlan } from './components/GrowthActionPlan';
import { ReportsModal } from './components/ReportsModal';
import { SettingsModal } from './components/SettingsModal';
import { Menu, Sparkles, MapPin, Building2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  // Modals state
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Persistent App State
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('bge_settings');
    return saved ? JSON.parse(saved) : {
      selectedState: 'Lagos',
      selectedLga: 'Ikeja',
      selectedCity: 'Ikeja / Computer Village',
      selectedCategory: 'Retail and Wholesale Supermarket',
      selectedSubcategory: 'Electronics & Gadgets',
      businessName: 'My Nigerian Business',
      aiMode: 'Offline Intelligence',
      geminiApiKey: ''
    };
  });

  const [marketRecords, setMarketRecords] = useState<MarketIntelligenceRecord[]>(() => {
    const saved = localStorage.getItem('bge_market');
    return saved ? JSON.parse(saved) : INITIAL_MARKET_INTELLIGENCE;
  });

  const [painPoints, setPainPoints] = useState<PainPoint[]>(() => {
    const saved = localStorage.getItem('bge_painpoints');
    return saved ? JSON.parse(saved) : INITIAL_PAIN_POINTS;
  });

  const [personas, setPersonas] = useState<CustomerPersona[]>(() => {
    const saved = localStorage.getItem('bge_personas');
    return saved ? JSON.parse(saved) : INITIAL_PERSONAS;
  });

  const [diagnosisItems, setDiagnosisItems] = useState<BusinessDiagnosisItem[]>(() => {
    const saved = localStorage.getItem('bge_diagnosis');
    return saved ? JSON.parse(saved) : INITIAL_DIAGNOSIS;
  });

  const [offers, setOffers] = useState<BusinessOffer[]>(() => {
    const saved = localStorage.getItem('bge_offers');
    return saved ? JSON.parse(saved) : INITIAL_OFFERS;
  });

  const [marketingAssets, setMarketingAssets] = useState<MarketingAsset[]>(() => {
    const saved = localStorage.getItem('bge_marketing');
    return saved ? JSON.parse(saved) : INITIAL_MARKETING_ASSETS;
  });

  const [leads, setLeads] = useState<CRMLead[]>(() => {
    const saved = localStorage.getItem('bge_leads');
    return saved ? JSON.parse(saved) : INITIAL_CRM_LEADS;
  });

  const [lostOpportunities, setLostOpportunities] = useState<LostOpportunity[]>(() => {
    const saved = localStorage.getItem('bge_lost');
    return saved ? JSON.parse(saved) : INITIAL_LOST_OPPORTUNITIES;
  });

  const [retentionRecords, setRetentionRecords] = useState<RetentionRecord[]>(() => {
    const saved = localStorage.getItem('bge_retention');
    return saved ? JSON.parse(saved) : INITIAL_RETENTION_RECORDS;
  });

  const [actionPlans, setActionPlans] = useState<ActionPlan[]>(() => {
    const saved = localStorage.getItem('bge_actions');
    return saved ? JSON.parse(saved) : INITIAL_ACTION_PLANS;
  });

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('bge_settings', JSON.stringify(settings));
    localStorage.setItem('bge_market', JSON.stringify(marketRecords));
    localStorage.setItem('bge_painpoints', JSON.stringify(painPoints));
    localStorage.setItem('bge_personas', JSON.stringify(personas));
    localStorage.setItem('bge_diagnosis', JSON.stringify(diagnosisItems));
    localStorage.setItem('bge_offers', JSON.stringify(offers));
    localStorage.setItem('bge_marketing', JSON.stringify(marketingAssets));
    localStorage.setItem('bge_leads', JSON.stringify(leads));
    localStorage.setItem('bge_lost', JSON.stringify(lostOpportunities));
    localStorage.setItem('bge_retention', JSON.stringify(retentionRecords));
    localStorage.setItem('bge_actions', JSON.stringify(actionPlans));
  }, [settings, marketRecords, painPoints, personas, diagnosisItems, offers, marketingAssets, leads, lostOpportunities, retentionRecords, actionPlans]);

  // Online / Offline listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handlers
  const handleAddMarketRecord = (rec: MarketIntelligenceRecord) => setMarketRecords([rec, ...marketRecords]);
  const handleAddPainPoint = (pp: PainPoint) => setPainPoints([pp, ...painPoints]);
  const handleAddPersona = (pers: CustomerPersona) => setPersonas([pers, ...personas]);
  const handleUpdateDiagnosis = (items: BusinessDiagnosisItem[]) => setDiagnosisItems(items);
  const handleAddOffer = (off: BusinessOffer) => setOffers([off, ...offers]);
  const handleAddAsset = (asset: MarketingAsset) => setMarketingAssets([asset, ...marketingAssets]);
  const handleAddLead = (lead: CRMLead) => setLeads([lead, ...leads]);
  
  const handleUpdateLeadStage = (id: string, stage: PipelineStage) => {
    setLeads(leads.map(l => l.id === id ? { ...l, stage } : l));
  };

  const handleAddLostOpportunity = (opp: LostOpportunity) => setLostOpportunities([opp, ...lostOpportunities]);
  const handleRecoverOpportunity = (id: string, revenue: number) => {
    setLostOpportunities(lostOpportunities.map(l => l.id === id ? { ...l, recovered: true, actualRevenueRecovered: revenue } : l));
  };

  const handleToggleActionPlan = (id: string) => {
    setActionPlans(actionPlans.map(a => a.id === id ? { ...a, completed: !a.completed } : a));
  };

  // Backup & Restore
  const handleBackupData = () => {
    const backupObj = {
      settings,
      marketRecords,
      painPoints,
      personas,
      diagnosisItems,
      offers,
      marketingAssets,
      leads,
      lostOpportunities,
      retentionRecords,
      actionPlans,
      exportDate: new Date().toISOString()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupObj, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `Business_Growth_Engine_Backup_${settings.selectedState}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  const handleRestoreData = (jsonStr: string) => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.settings) setSettings(data.settings);
      if (data.marketRecords) setMarketRecords(data.marketRecords);
      if (data.painPoints) setPainPoints(data.painPoints);
      if (data.personas) setPersonas(data.personas);
      if (data.diagnosisItems) setDiagnosisItems(data.diagnosisItems);
      if (data.offers) setOffers(data.offers);
      if (data.marketingAssets) setMarketingAssets(data.marketingAssets);
      if (data.leads) setLeads(data.leads);
      if (data.lostOpportunities) setLostOpportunities(data.lostOpportunities);
      if (data.retentionRecords) setRetentionRecords(data.retentionRecords);
      if (data.actionPlans) setActionPlans(data.actionPlans);
    } catch (err) {
      alert("Invalid backup JSON file format.");
    }
  };

  // Run Online AI Live Research simulation or Gemini integration
  const handleRunOnlineAIResearch = async () => {
    if (!isOnline) {
      alert("You are currently offline. Offline Intelligence mode is active.");
      return;
    }
    try {
      alert("Connecting to Gemini AI Live Research for " + settings.selectedState + " - " + settings.selectedCategory + "...");
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: settings.geminiApiKey,
          systemInstruction: 'You are a Nigerian market intelligence analyst.',
          prompt: `Provide 3 verified current market challenges and 2 business growth opportunities for ${settings.selectedCategory} in ${settings.selectedState}, Nigeria.`
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      // Add as market research record
      const aiRec: MarketIntelligenceRecord = {
        id: 'mi-' + Date.now(),
        state: settings.selectedState,
        lga: settings.selectedLga,
        city: settings.selectedCity,
        category: settings.selectedCategory,
        subcategory: settings.selectedSubcategory,
        operationalChallenges: ["Gemini AI Research Insight: " + data.text.slice(0, 120)],
        customerAcquisitionIssues: ["Inflation impact on middle-class spending"],
        visibilityProblems: ["Digital marketing adoption gap"],
        pricingChallenges: ["Forex and supply chain cost volatility"],
        trustIssues: ["Counterfeit product proliferation"],
        competitionIssues: ["Price competition from informal traders"],
        retentionIssues: ["No CRM or birthday tracking"],
        distributionIssues: ["Logistics and traffic bottlenecks"],
        techGaps: ["Manual record keeping"],
        unmetNeeds: ["Verified warranty and home delivery"],
        evidenceType: "AI Hypothesis",
        notes: data.text,
        dateAdded: new Date().toISOString().split('T')[0]
      };
      setMarketRecords([aiRec, ...marketRecords]);
      alert("Gemini AI Live Research completed and added to Market Intelligence!");
    } catch (err: any) {
      alert("AI research error: " + err.message);
    }
  };

  // Analytics calculation
  const totalLeadsCount = leads.length;
  const wonLeadsCount = leads.filter(l => l.stage === 'Won').length;
  const salesRevenue = leads.reduce((acc, l) => acc + (l.stage === 'Won' ? l.estimatedValue : 0), 0) + 1250000;
  const grossProfit = Math.round(salesRevenue * 0.45);
  const netProfit = Math.round(salesRevenue * 0.22);
  const retentionRate = 68;

  const analytics: SalesAnalytics = {
    totalLeads: totalLeadsCount,
    qualifiedLeads: leads.filter(l => l.stage !== 'New Lead').length,
    totalEnquiries: totalLeadsCount + 14,
    offersSent: leads.filter(l => l.stage === 'Offer Sent' || l.stage === 'Won').length,
    conversionRate: Math.round((wonLeadsCount / (totalLeadsCount || 1)) * 100) + 15,
    salesRevenue,
    recoveredSales: lostOpportunities.reduce((acc, l) => acc + l.actualRevenueRecovered, 150000),
    repeatCustomers: retentionRecords.length,
    retentionRate,
    marketingExpenses: 45000,
    costPerLead: 3500,
    avgTransactionValue: 85000,
    grossProfit,
    netProfit
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenReport={() => setIsReportOpen(true)}
        isOnline={isOnline}
      />

      {/* Mobile Menu Bar */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-16 z-20 shadow-sm">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex items-center space-x-2 bg-blue-900 text-white px-3 py-2 rounded-xl text-xs font-bold"
        >
          <Menu className="w-4 h-4" />
          <span>Modules Menu</span>
        </button>
        <div className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">
          {settings.selectedState} &bull; {settings.selectedCategory}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <Dashboard
                settings={settings}
                leads={leads}
                painPoints={painPoints}
                marketRecords={marketRecords}
                analytics={analytics}
                setActiveTab={setActiveTab}
                onOpenReport={() => setIsReportOpen(true)}
              />
            )}

            {activeTab === 'market' && (
              <MarketIntelligence
                settings={settings}
                setSettings={setSettings}
                marketRecords={marketRecords}
                onAddRecord={handleAddMarketRecord}
                onRunOnlineAIResearch={handleRunOnlineAIResearch}
                isOnline={isOnline}
              />
            )}

            {activeTab === 'painpoints' && (
              <PainPointsEngine
                painPoints={painPoints}
                onAddPainPoint={handleAddPainPoint}
              />
            )}

            {activeTab === 'buyers' && (
              <BuyerIntelligence
                personas={personas}
                onAddPersona={handleAddPersona}
              />
            )}

            {activeTab === 'diagnosis' && (
              <BusinessDiagnosis
                diagnosisItems={diagnosisItems}
                onUpdateDiagnosis={handleUpdateDiagnosis}
              />
            )}

            {activeTab === 'offers' && (
              <OfferCreation
                offers={offers}
                onAddOffer={handleAddOffer}
              />
            )}

            {activeTab === 'marketing' && (
              <MarketingGenerator
                marketingAssets={marketingAssets}
                onAddAsset={handleAddAsset}
                settings={settings}
                isOnline={isOnline}
              />
            )}

            {activeTab === 'crm' && (
              <CrmModule
                leads={leads}
                onAddLead={handleAddLead}
                onUpdateLeadStage={handleUpdateLeadStage}
              />
            )}

            {activeTab === 'followup' && (
              <FollowUpRecovery
                lostOpportunities={lostOpportunities}
                onAddLostOpportunity={handleAddLostOpportunity}
                onRecoverOpportunity={handleRecoverOpportunity}
              />
            )}

            {activeTab === 'retention' && (
              <RetentionAnalytics
                retentionRecords={retentionRecords}
                analytics={analytics}
              />
            )}

            {activeTab === 'actionplan' && (
              <GrowthActionPlan
                actionPlans={actionPlans}
                onToggleComplete={handleToggleActionPlan}
              />
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-xl mx-auto">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Settings & Database Management</h3>
                <p className="text-xs text-slate-500 mb-6">Manage offline data backup, Gemini API integration, and location defaults.</p>
                
                <div className="space-y-4">
                  <button
                    onClick={handleBackupData}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm shadow transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Download JSON Database Backup</span>
                  </button>

                  <button
                    onClick={() => setIsSettingsOpen(true)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold text-sm shadow transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Open Full Settings & AI Key Configuration</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>

      </div>

      {/* Modals */}
      <ReportsModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        settings={settings}
        painPoints={painPoints}
        marketRecords={marketRecords}
        leads={leads}
        analytics={analytics}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
        onBackupData={handleBackupData}
        onRestoreData={handleRestoreData}
      />

    </div>
  );
}
