'use client';

import React from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_PRODUCTS } from '../../lib/queries';
import { useAuth } from '../../context/AuthContext';
import { 
  BarChart3, 
  Package, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { data, loading, error } = useQuery<any, any>(GET_PRODUCTS);
  const router = useRouter();

  React.useEffect(() => {
    if (!authLoading && user?.role !== 'MANAGER') {
      router.push('/products');
    }
  }, [user, authLoading, router]);

  if (loading || authLoading) return null;

  const totalProducts = data?.products.length || 0;
  const totalStock = data?.products.reduce((acc: number, p: any) => acc + p.stock, 0) || 0;
  const totalValue = data?.products.reduce((acc: number, p: any) => acc + (p.price * p.stock), 0) || 0;
  const lowStockItems = data?.products.filter((p: any) => p.stock < 50).length || 0;

  const stats = [
    { name: 'Total Commodities', value: totalProducts, icon: Package, change: '+2.5%', changeType: 'increase', color: 'indigo' },
    { name: 'Total Stock Volume', value: totalStock.toLocaleString(), icon: BarChart3, change: '-4.1%', changeType: 'decrease', color: 'blue' },
    { name: 'Total Inventory Value', value: `$${(totalValue / 1000).toFixed(1)}k`, icon: DollarSign, change: '+12.7%', changeType: 'increase', color: 'emerald' },
    { name: 'Low Stock Alerts', value: lowStockItems, icon: AlertTriangle, change: '+3', changeType: 'increase', color: 'amber' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manager Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Overview of your global commodity operations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((item) => (
          <div key={item.name} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-xl bg-${item.color}-50 dark:bg-${item.color}-900/20 text-${item.color}-600 dark:text-${item.color}-400`}>
                <item.icon className="h-6 w-6" />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold ${item.changeType === 'increase' ? 'text-emerald-600' : 'text-red-600'}`}>
                <span>{item.change}</span>
                {item.changeType === 'increase' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.name}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Activity className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Live Performance</h3>
            </div>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs font-bold text-slate-500 dark:text-slate-400 focus:ring-0">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          
          <div className="h-64 flex items-end justify-between space-x-2">
            {[45, 60, 35, 80, 55, 90, 70, 85, 40, 65, 50, 75].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div 
                  className="bg-indigo-600/20 dark:bg-indigo-500/10 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 rounded-t-lg transition-all duration-300" 
                  style={{ height: `${h}%` }}
                ></div>
                <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded">
                  {h}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { type: 'Stock In', item: 'Gold Bar', time: '2 hours ago', qty: '+5' },
              { type: 'Price Update', item: 'Crude Oil', time: '5 hours ago', qty: '$75.2' },
              { type: 'Low Stock', item: 'Silver Coin', time: '1 day ago', qty: '12' },
              { type: 'New Entry', item: 'Platinum', time: '2 days ago', qty: 'New' },
            ].map((act, i) => (
              <div key={i} className="flex items-start justify-between">
                <div className="flex space-x-3">
                  <div className={`mt-1 h-2 w-2 rounded-full ${i === 2 ? 'bg-red-500' : 'bg-indigo-500'}`}></div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{act.type}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{act.item}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{act.qty}</p>
                  <p className="text-[10px] text-slate-400">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all border border-indigo-100 dark:border-indigo-900/30">
            View All Reports
          </button>
        </div>
      </div>
    </div>
  );
}
