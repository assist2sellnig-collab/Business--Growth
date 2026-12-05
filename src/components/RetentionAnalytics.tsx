import React from 'react';
import { RetentionRecord, SalesAnalytics } from '../types';
import { TrendingUp, Users, DollarSign, Award, Star, RefreshCw } from 'lucide-react';

interface RetentionAnalyticsProps {
  retentionRecords: RetentionRecord[];
  analytics: SalesAnalytics;
}

export const RetentionAnalytics: React.FC<RetentionAnalyticsProps> = ({ retentionRecords, analytics }) => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-1">
          <TrendingUp className="w-4 h-4" />
          <span>Customer Retention & Sales Performance Analytics</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
          Revenue, Profitability & Customer Lifetime Value Analytics
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Distinguish revenue, gross profit, net profit, and track repeat-purchase customer loyalty.
        </p>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Total Sales Revenue</p>
          <h3 className="text-2xl font-extrabold text-slate-900">₦{analytics.salesRevenue.toLocaleString()}</h3>
          <p className="text-xs text-emerald-600 font-medium mt-1">+18% growth this month</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Gross Profit (Est.)</p>
          <h3 className="text-2xl font-extrabold text-slate-900">₦{analytics.grossProfit.toLocaleString()}</h3>
          <p className="text-xs text-blue-600 font-medium mt-1">Average 45% margin</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Net Profit (Est.)</p>
          <h3 className="text-2xl font-extrabold text-slate-900">₦{analytics.netProfit.toLocaleString()}</h3>
          <p className="text-xs text-emerald-600 font-medium mt-1">After operational expenses</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Customer Retention Rate</p>
          <h3 className="text-2xl font-extrabold text-slate-900">{analytics.retentionRate}%</h3>
          <p className="text-xs text-purple-600 font-medium mt-1">Repeat buyer engagement</p>
        </div>

      </div>

      {/* Retention & Loyalty Database */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-lg">Customer Retention & Loyalty Programme</h3>
          </div>
          <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
            {retentionRecords.length} Active Loyal Customers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Last Purchase Date</th>
                <th className="py-3 px-4">Total Spent</th>
                <th className="py-3 px-4">Loyalty Points</th>
                <th className="py-3 px-4">Satisfaction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {retentionRecords.map((ret) => (
                <tr key={ret.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{ret.customerName}</td>
                  <td className="py-3 px-4">{ret.phone}</td>
                  <td className="py-3 px-4">{ret.lastPurchaseDate}</td>
                  <td className="py-3 px-4 font-extrabold text-emerald-700">₦{ret.totalSpent.toLocaleString()}</td>
                  <td className="py-3 px-4 font-semibold text-purple-700">{ret.loyaltyPoints} pts</td>
                  <td className="py-3 px-4 flex items-center space-x-0.5 text-amber-500">
                    {Array.from({ length: ret.satisfactionScore }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
