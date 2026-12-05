import React from 'react';
import { AppSettings } from '../types';
import { Globe, Wifi, WifiOff, Settings as SettingsIcon, FileText, Sparkles } from 'lucide-react';

interface NavbarProps {
  settings: AppSettings;
  onOpenSettings: () => void;
  onOpenReport: () => void;
  isOnline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ settings, onOpenSettings, onOpenReport, isOnline }) => {
  return (
    <header className="bg-blue-950 text-white shadow-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-inner flex items-center justify-center font-bold text-lg">
            BGE
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-lg sm:text-xl tracking-tight">BUSINESS GROWTH ENGINE</h1>
              <span className="hidden md:inline-block bg-blue-800 text-blue-200 text-xs px-2 py-0.5 rounded-full font-medium">
                Nigeria Edition
              </span>
            </div>
            <p className="text-xs text-blue-300 hidden sm:block">
              Discover Real Problems • Create Valuable Solutions • Build Sales Systems
            </p>
          </div>
        </div>

        {/* Location & Context Badge */}
        <div className="hidden lg:flex items-center space-x-2 bg-blue-900/80 px-3 py-1.5 rounded-lg border border-blue-800 text-xs">
          <Globe className="w-4 h-4 text-blue-400" />
          <span className="text-blue-200 font-medium">
            {settings.selectedState}, {settings.selectedLga} | <span className="text-white font-semibold">{settings.selectedCategory}</span>
          </span>
        </div>

        {/* Actions & Status */}
        <div className="flex items-center space-x-3">
          {/* Offline / Online Status */}
          <div className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            isOnline ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50' : 'bg-amber-900/60 text-amber-300 border border-amber-700/50'
          }`}>
            {isOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Online (AI Active)</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Offline-First Mode</span>
              </>
            )}
          </div>

          {/* AI Mode Indicator */}
          <div className="hidden xl:flex items-center space-x-1 bg-blue-900 px-2.5 py-1 rounded-md text-xs text-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>{settings.aiMode}</span>
          </div>

          {/* Report Button */}
          <button
            onClick={onOpenReport}
            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow transition-colors"
            title="Generate Executive Report & Export PDF"
          >
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Export Report</span>
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 bg-blue-900 hover:bg-blue-800 text-blue-200 hover:text-white rounded-lg transition-colors"
            title="Settings & Data Backup"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
};
