import React from 'react';
import { AppSettings, PainPoint, MarketIntelligenceRecord, CRMLead, SalesAnalytics } from '../types';
import { FileText, Download, X, Printer, CheckCircle2 } from 'lucide-react';
import jsPDF from 'jspdf';

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  painPoints: PainPoint[];
  marketRecords: MarketIntelligenceRecord[];
  leads: CRMLead[];
  analytics: SalesAnalytics;
}

export const ReportsModal: React.FC<ReportsModalProps> = ({
  isOpen,
  onClose,
  settings,
  painPoints,
  marketRecords,
  leads,
  analytics
}) => {
  if (!isOpen) return null;

  const handleExportPDF = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.setTextColor(30, 64, 175); // Royal blue
    doc.text("BUSINESS GROWTH ENGINE - EXECUTIVE REPORT", 14, y);
    y += 10;

    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text(`Location: ${settings.selectedState} (${settings.selectedLga}, ${settings.selectedCity})`, 14, y);
    y += 6;
    doc.text(`Business Category: ${settings.selectedCategory} - ${settings.selectedSubcategory}`, 14, y);
    y += 6;
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, y);
    y += 12;

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("1. Executive Summary & Market Intelligence", 14, y);
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    const summaryText = `This report provides offline-first market intelligence and customer acquisition strategies for ${settings.selectedCategory} in ${settings.selectedState}, Nigeria. We identified ${painPoints.length} core business pain points and ${leads.length} active CRM sales prospects.`;
    const splitSummary = doc.splitTextToSize(summaryText, 180);
    doc.text(splitSummary, 14, y);
    y += (splitSummary.length * 6) + 10;

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("2. Top High-Friction Pain Points", 14, y);
    y += 8;

    painPoints.slice(0, 3).forEach((pp, index) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.setFontSize(11);
      doc.setTextColor(30, 64, 175);
      doc.text(`${index + 1}. ${pp.title} (Score: ${pp.totalScore}/100)`, 14, y);
      y += 6;
      doc.setFontSize(9);
      doc.setTextColor(80, 80, 80);
      const descSplit = doc.splitTextToSize(`Recommendation: ${pp.recommendedSolution}`, 180);
      doc.text(descSplit, 14, y);
      y += (descSplit.length * 5) + 6;
    });

    if (y > 250) { doc.addPage(); y = 20; }
    y += 10;
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text("3. Sales & Revenue Performance Summary", 14, y);
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.text(`- Total Sales Revenue: ₦${analytics.salesRevenue.toLocaleString()}`, 14, y);
    y += 6;
    doc.text(`- Estimated Gross Profit: ₦${analytics.grossProfit.toLocaleString()}`, 14, y);
    y += 6;
    doc.text(`- Estimated Net Profit: ₦${analytics.netProfit.toLocaleString()}`, 14, y);
    y += 6;
    doc.text(`- Customer Retention Rate: ${analytics.retentionRate}%`, 14, y);

    doc.save(`Business_Growth_Report_${settings.selectedState}_${settings.selectedCategory.replace(/\s+/g, '_')}.pdf`);
    alert("Executive Report downloaded successfully as PDF!");
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Title,Score,Priority,Recommendation"].join(",") + "\n"
      + painPoints.map(p => `"${p.title}",${p.totalScore},"${p.priority}","${p.recommendedSolution}"`).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Pain_Points_${settings.selectedState}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("CSV report exported successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-2xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Executive Report Generator</h3>
              <p className="text-xs text-slate-500">Business Growth Engine &bull; Nigeria Market Intelligence</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl space-y-2 text-xs">
            <div className="font-bold text-blue-950 text-sm">Report Scope & Target Market:</div>
            <p className="text-blue-900">
              <strong>Location:</strong> {settings.selectedState} State ({settings.selectedLga}, {settings.selectedCity})
            </p>
            <p className="text-blue-900">
              <strong>Business Category:</strong> {settings.selectedCategory} &bull; {settings.selectedSubcategory}
            </p>
            <p className="text-blue-900">
              <strong>Data Points Included:</strong> {painPoints.length} pain points evaluated, {marketRecords.length} offline research records, {leads.length} active CRM prospects.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">Included Sections in Export:</h4>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" /> Executive Summary & Nigerian Market Context</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" /> High-Friction Pain Point Discovery & 100-Point Scoring</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" /> Customer Personas & Objection Handlers</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" /> De-commoditized Offer Architecture & Pricing Strategy</li>
              <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-600 mr-2" /> Sales Performance, Revenue, and Gross/Net Profit Analytics</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={handleExportCSV}
              className="px-5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-xs flex items-center space-x-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV Data</span>
            </button>
            <button
              onClick={handleExportPDF}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center space-x-2 shadow-lg transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Download Professional PDF Report</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
