/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Youtube, 
  Briefcase, 
  DollarSign, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  User,
  ArrowUpRight,
  MoreVertical,
  Activity,
  PlusCircle,
  Coins,
  ArrowRightLeft
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

import TaskView from './TaskView.tsx';
import WithdrawView from './WithdrawView.tsx';
import DepositView from './DepositView.tsx';
import ProfileView from './ProfileView.tsx';

const chartData = [
  { name: 'Week 1', earnings: 400 },
  { name: 'Week 2', earnings: 700 },
  { name: 'Week 3', earnings: 600 },
  { name: 'Week 4', earnings: 1200 },
  { name: 'Week 5', earnings: 1000 },
  { name: 'Week 6', earnings: 1800 },
];

interface DashboardProps {
  onLogout: () => void;
}

type ViewType = 'overview' | 'tasks' | 'withdraw' | 'deposit' | 'profile' | 'referrals';

export default function Dashboard({ onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState<ViewType>('overview');
  const [balance, setBalance] = useState('0');
  const [history, setHistory] = useState<any[]>([]);

  const syncState = () => {
    const bal = localStorage.getItem('userBalance') || '4280.50';
    setBalance(bal);
    const hist = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
    if (hist.length === 0 && bal === '4280.50') {
      const initialHistory = [
        { id: 1, type: 'Payment Received', detail: 'Freelancing Course Sale', time: '2h ago', amount: '+$45.00', positive: true },
        { id: 2, type: 'YouTube Payout', detail: 'AdSense Revenue', time: '5h ago', amount: '+$180.20', positive: true },
      ];
      setHistory(initialHistory);
    } else {
      setHistory(hist);
    }
  };

  useEffect(() => {
    syncState();
    window.addEventListener('balanceUpdate', syncState);
    return () => window.removeEventListener('balanceUpdate', syncState);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'tasks': return <TaskView />;
      case 'withdraw': return <WithdrawView />;
      case 'deposit': return <DepositView />;
      case 'profile': return <ProfileView />;
      case 'overview':
      default:
        return (
          <div className="space-y-8">
             {/* Stats Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard 
                label="Total Balance" 
                value={`$${balance}`} 
                trend="+12.5%" 
                icon={DollarSign}
                color="bg-brand-500"
              />
              <StatsCard 
                label="Daily Tasks" 
                value="4 Available" 
                trend="New" 
                icon={Coins}
                color="bg-purple-500"
              />
              <StatsCard 
                label="Freelancing" 
                value="$2,450.00" 
                trend="+15.3%" 
                icon={Briefcase}
                color="bg-emerald-500"
              />
              <StatsCard 
                label="Affiliate" 
                value="$710.00" 
                trend="+4.1%" 
                icon={TrendingUp}
                color="bg-orange-500"
              />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Chart */}
              <section className="lg:col-span-2 glass p-8 rounded-[2.5rem] border-white/5">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-display font-bold">Earnings Performance</h3>
                  <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-400 outline-none">
                    <option>Last 6 Weeks</option>
                    <option>Last 3 Months</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0088ff" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#0088ff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#002245', 
                          borderColor: 'rgba(255,255,255,0.1)',
                          borderRadius: '16px',
                          color: '#fff'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="earnings" 
                        stroke="#0088ff" 
                        fillOpacity={1} 
                        fill="url(#colorEarnings)" 
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* Recent Activity */}
              <section className="glass p-8 rounded-[2.5rem] border-white/5">
                <h3 className="text-xl font-display font-bold mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {history.slice(0, 5).map((item: any, i) => (
                    <ActivityItem 
                      key={item.id || i}
                      title={item.type || item.title} 
                      detail={item.detail || item.date} 
                      time={item.time || ''} 
                      amount={item.amount} 
                      positive={item.positive !== undefined ? item.positive : item.amount.startsWith('+')} 
                    />
                  ))}
                  {history.length === 0 && <p className="text-center text-slate-500 py-10">No recent activity</p>}
                </div>
                <button className="w-full mt-8 py-3 glass hover:bg-white/10 rounded-2xl text-sm font-medium transition-all">
                  View Full History
                </button>
              </section>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-brand-950 font-sans text-slate-200 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 glass border-r-0 border-white/5 m-4 rounded-[3rem] relative">
        <div className="p-8 flex items-center gap-2">
          <div className="bg-brand-500 p-2 rounded-lg">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Income<span className="text-brand-400">BD</span>
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={currentView === 'overview'} 
            onClick={() => setCurrentView('overview')}
          />
          <SidebarItem 
            icon={Coins} 
            label="Daily Tasks" 
            active={currentView === 'tasks'} 
            onClick={() => setCurrentView('tasks')}
          />
          <SidebarItem 
            icon={PlusCircle} 
            label="Deposit Points" 
            active={currentView === 'deposit'} 
            onClick={() => setCurrentView('deposit')}
          />
          <SidebarItem 
            icon={ArrowRightLeft} 
            label="Withdrawal" 
            active={currentView === 'withdraw'} 
            onClick={() => setCurrentView('withdraw')}
          />
          <SidebarItem 
            icon={User} 
            label="My Profile" 
            active={currentView === 'profile'} 
            onClick={() => setCurrentView('profile')}
          />
          <SidebarItem 
            icon={TrendingUp} 
            label="Referrals" 
            active={currentView === 'referrals'} 
            onClick={() => setCurrentView('profile')}
          />
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-6 glass rounded-3xl border-brand-500/20 bg-brand-500/5 mb-4">
               <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Your Balance</p>
               <h4 className="text-xl font-display font-bold text-white mb-2">${balance}</h4>
               <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 w-[75%]" />
               </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all group"
          >
            <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-8 relative">
        {/* Mobile Navbar Overlay (simplified for demo) */}
        <div className="lg:hidden flex items-center justify-between mb-8 glass p-4 rounded-2xl">
           <span className="font-display font-bold">OnlineIncomeBD</span>
           <button onClick={onLogout} className="p-2 glass rounded-xl"><LogOut className="w-5 h-5 text-red-400" /></button>
        </div>

        {/* Top Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-gradient capitalize">{currentView}</h1>
            <p className="text-slate-500">
               {currentView === 'overview' ? 'স্বাগতম, আপনার আজকের আয়ের আপডেট দেখে নিন।' : 'Manage your digital career and earnings efficiently.'}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group hidden xl:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search everything..."
                className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-all w-72"
              />
            </div>
            <button className="glass p-3.5 rounded-2xl relative text-slate-400 hover:text-white transition-colors border-white/10">
              <Bell className="w-5 h-5" />
              <span className="absolute top-3.5 right-3.5 w-2.5 h-2.5 bg-brand-400 rounded-full border-2 border-brand-950" />
            </button>
            <div 
              onClick={() => setCurrentView('profile')}
              className="flex items-center gap-3 glass py-2 px-3 rounded-2xl border-white/20 hover:border-brand-500/50 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-brand-500/30 group-hover:scale-95 transition-transform">
                <img 
                  src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" 
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block">
                <span className="block font-bold text-sm leading-none">John Doe</span>
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-tighter">Elite Member</span>
              </div>
            </div>
          </div>
        </header>

        {/* View Switcher Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${
      active ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'
    }`}>
      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'group-hover:scale-110 transition-transform'}`} />
      <span className="font-medium tracking-wide">{label}</span>
      {active && <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />}
    </button>
  );
}

function StatsCard({ label, value, trend, icon: Icon, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass p-7 rounded-[2.5rem] border-white/5 group transition-all"
    >
      <div className="flex items-start justify-between mb-5">
        <div className={`p-3.5 rounded-2xl ${color} shadow-lg shadow-black/20`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-right">
          <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
            trend === 'New' ? 'text-brand-400 bg-brand-400/10' : 'text-emerald-400 bg-emerald-400/10'
          }`}>
            {trend}
          </span>
        </div>
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
        <h4 className="text-3xl font-display font-bold text-white leading-none">{value}</h4>
      </div>
    </motion.div>
  );
}

function ActivityItem({ title, detail, time, amount, positive }: any) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 rounded-[1.2rem] glass flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        <ArrowUpRight className={`w-5 h-5 ${positive ? 'text-emerald-400' : 'text-red-400 -rotate-90'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm truncate text-white">{title}</p>
        <p className="text-xs text-slate-500 truncate leading-tight mt-0.5">{detail}</p>
      </div>
      <div className="text-right shrink-0">
        <p className={`font-bold text-sm ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
          {amount}
        </p>
        <p className="text-[10px] text-slate-600 uppercase font-black tracking-tighter mt-1">{time}</p>
      </div>
    </div>
  );
}

