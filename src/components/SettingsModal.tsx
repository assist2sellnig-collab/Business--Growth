import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Settings, X, ShieldCheck, Download, Upload, Key, Sparkles } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  onBackupData: () => void;
  onRestoreData: (jsonStr: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  setSettings,
  onBackupData,
  onRestoreData
}) => {
  const [apiKeyInput, setApiKeyInput] = useState(settings.geminiApiKey);
  const [aiMode, setAiMode] = useState(settings.aiMode);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(prev => ({
      ...prev,
      geminiApiKey: apiKeyInput,
      aiMode
    }));
    alert("Settings & API configuration saved successfully!");
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        onRestoreData(content);
        alert("Database restored successfully from backup file!");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-900 text-white p-2.5 rounded-2xl">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Settings & Offline Database</h3>
              <p className="text-xs text-slate-500">Backup, Restore & AI Intelligence Mode</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* AI Mode Selection */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center">
              <Sparkles className="w-4 h-4 text-purple-600 mr-2" /> AI Intelligence Mode
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <label className={`flex items-center space-x-2 p-3 rounded-xl border cursor-pointer text-xs font-semibold ${
                aiMode === 'Offline Intelligence' ? 'bg-blue-50 border-blue-600 text-blue-900' : 'bg-white border-slate-300 text-slate-700'
              }`}>
                <input
                  type="radio"
                  name="aimode"
                  checked={aiMode === 'Offline Intelligence'}
                  onChange={() => setAiMode('Offline Intelligence')}
                  className="accent-blue-600"
                />
                <span>Offline Intelligence (Pre-loaded Nigerian Frameworks)</span>
              </label>

              <label className={`flex items-center space-x-2 p-3 rounded-xl border cursor-pointer text-xs font-semibold ${
                aiMode === 'Online Intelligence (Gemini)' ? 'bg-blue-50 border-blue-600 text-blue-900' : 'bg-white border-slate-300 text-slate-700'
              }`}>
                <input
                  type="radio"
                  name="aimode"
                  checked={aiMode === 'Online Intelligence (Gemini)'}
                  onChange={() => setAiMode('Online Intelligence (Gemini)')}
                  className="accent-blue-600"
                />
                <span>Online Intelligence (Gemini AI API)</span>
              </label>
            </div>
          </div>

          {/* Gemini API Key */}
          {aiMode === 'Online Intelligence (Gemini)' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 flex items-center">
                <Key className="w-4 h-4 text-amber-600 mr-1.5" /> Gemini API Key (Optional)
              </label>
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                If left blank, the app will use environment secrets or offline templates securely.
              </p>
            </div>
          )}

          {/* Backup & Restore */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mr-2" /> Offline Database Backup & Restore
            </h4>
            <p className="text-xs text-slate-600">
              Download a complete JSON backup of your research records, pain points, CRM leads, and marketing assets to store locally on your device.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onBackupData}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Backup JSON Database</span>
              </button>

              <label className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-xl text-xs font-semibold shadow flex items-center space-x-2 cursor-pointer transition-all">
                <Upload className="w-4 h-4" />
                <span>Restore JSON Backup</span>
                <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow"
            >
              Save Settings
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
