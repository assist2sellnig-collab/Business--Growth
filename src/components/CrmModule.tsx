import React, { useState } from 'react';
import { CRMLead, PipelineStage } from '../types';
import { Kanban, Plus, Phone, Mail, MapPin, MessageCircle, DollarSign, Calendar } from 'lucide-react';

interface CrmModuleProps {
  leads: CRMLead[];
  onAddLead: (lead: CRMLead) => void;
  onUpdateLeadStage: (id: string, stage: PipelineStage) => void;
}

export const CrmModule: React.FC<CrmModuleProps> = ({ leads, onAddLead, onUpdateLeadStage }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Lagos');
  const [interest, setInterest] = useState('');
  const [estimatedValue, setEstimatedValue] = useState(50000);
  const [leadSource, setLeadSource] = useState('WhatsApp');
  const [notes, setNotes] = useState('');

  const stages: PipelineStage[] = [
    'New Lead',
    'Contacted',
    'Interested',
    'Offer Sent',
    'Negotiation',
    'Won',
    'Lost',
    'Follow-up Required'
  ];

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: CRMLead = {
      id: 'lead-' + Date.now(),
      name,
      businessName: businessName || name,
      phone,
      email,
      location,
      stage: 'New Lead',
      interest: interest || 'General Inquiry',
      estimatedValue: Number(estimatedValue),
      leadSource,
      notes,
      lastContactDate: new Date().toISOString().split('T')[0],
      nextFollowUpDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
    };

    onAddLead(newLead);
    setShowAddModal(false);
    setName('');
    setBusinessName('');
    setPhone('');
    setEmail('');
    setInterest('');
    setNotes('');
    alert("New CRM prospect added successfully!");
  };

  const getWhatsAppLink = (phone: string, name: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const formatted = cleanPhone.startsWith('0') ? '234' + cleanPhone.slice(1) : cleanPhone;
    const msg = encodeURIComponent(`Hello ${name}, following up from Business Growth Engine regarding your enquiry. How can we assist you further today?`);
    return `https://wa.me/${formatted}?text=${msg}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
            <Kanban className="w-4 h-4" />
            <span>Offline CRM & Lead Generation Pipeline</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Customer Pipeline & Follow-Up Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Track enquiries, estimated deal values, follow-up dates, and send instant WhatsApp chat reminders.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Prospect</span>
        </button>
      </div>

      {/* Pipeline Kanban View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stage) => {
          const stageLeads = leads.filter(l => l.stage === stage);
          return (
            <div key={stage} className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">{stage}</span>
                <span className="bg-blue-100 text-blue-900 text-xs px-2 py-0.5 rounded-full font-bold">
                  {stageLeads.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {stageLeads.map((lead) => (
                  <div key={lead.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{lead.name}</h4>
                        <p className="text-xs text-slate-500">{lead.businessName}</p>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        ₦{lead.estimatedValue.toLocaleString()}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-slate-600">
                      <div className="flex items-center space-x-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{lead.location}</span>
                      </div>
                      <div className="text-blue-700 font-medium pt-1">
                        Interest: {lead.interest}
                      </div>
                    </div>

                    {/* Stage changer & WhatsApp button */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <a
                        href={getWhatsAppLink(lead.phone, lead.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 shadow transition-colors"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>

                      <select
                        value={lead.stage}
                        onChange={(e) => onUpdateLeadStage(lead.id, e.target.value as PipelineStage)}
                        className="bg-slate-100 border border-slate-300 rounded-lg text-xs px-2 py-1 text-slate-700 font-medium focus:outline-none"
                      >
                        {stages.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="text-center py-6 text-slate-400 text-xs italic">
                    No prospects in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Add New CRM Prospect</h3>
            <p className="text-xs text-slate-500 mb-4">Record contact details, interest, and estimated deal value.</p>

            <form onSubmit={handleCreateLead} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Mrs. Chinwe Okoro"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Name</label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Okoro Stores"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 08031234567"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location / City</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Ikeja, Lagos"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Deal Value (₦)</label>
                  <input
                    type="number"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Lead Source</label>
                  <select
                    value={leadSource}
                    onChange={(e) => setLeadSource(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Referral">Referral</option>
                    <option value="Walk-in">Walk-in</option>
                    <option value="Google Search">Google Search</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product / Service Interest</label>
                <input
                  type="text"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  placeholder="e.g. Family food provision bundle"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Notes & Follow-up Details</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record customer preferences..."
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
                  Save Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
