/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, Mail, Shield, Share2, Copy, Trophy, Target } from 'lucide-react';
import { useState } from 'react';

export default function ProfileView() {
  const [copied, setCopied] = useState(false);
  const referralLink = 'https://onlineincomebd.com/ref/freelancer_bd';

  const copyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-center gap-8 glass p-8 rounded-[3rem] border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px]" />
        
        <div className="relative">
          <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-brand-500 to-blue-600 p-1">
            <div className="w-full h-full rounded-[2.3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-brand-500 p-2 rounded-xl border-4 border-brand-950">
            <Shield className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="text-center md:text-left flex-1">
          <h2 className="text-3xl font-display font-bold text-white mb-1">John Doe</h2>
          <p className="text-brand-400 font-medium mb-4">Elite Member • Since May 2024</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm">
              <Mail className="w-4 h-4 text-slate-500" />
              <span>john@example.com</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm">
              <Trophy className="w-4 h-4 text-orange-400" />
              <span>Rank #124</span>
            </div>
          </div>
        </div>

        <button className="px-8 py-4 glass hover:bg-white/10 rounded-2xl font-bold transition-all border-white/20">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-brand-500/20 rounded-2xl">
                <Share2 className="text-brand-400 w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">Referral System</h3>
                <p className="text-sm text-slate-500">প্রতিটি রেফারেলের জন্য ১০০ পয়েন্ট বোনাস পান।</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-3">Your Referral Link</p>
                <div className="flex items-center gap-4">
                  <input 
                    readOnly 
                    value={referralLink}
                    className="bg-transparent border-none focus:ring-0 text-brand-300 font-mono text-sm flex-1 truncate"
                  />
                  <button 
                    onClick={copyReferral}
                    className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 rounded-xl text-sm font-bold transition-all"
                  >
                    {copied ? 'Copied!' : <><Copy className="w-4 h-4" /> Copy</>}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-2xl">
                  <p className="text-2xl font-bold text-white mb-1">24</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Referrals</p>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <p className="text-2xl font-bold text-brand-400 mb-1">2,400</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Referral Points</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <h3 className="text-lg font-display font-bold mb-6">Current Progress</h3>
            <div className="space-y-6">
              <ProgressItem label="Task Limit" current={8} total={10} color="bg-brand-400" />
              <ProgressItem label="Withdraw Goal" current={4280} total={5000} color="bg-emerald-500" />
              <ProgressItem label="Member Level" current={3} total={5} color="bg-purple-500" />
            </div>
          </div>

          <div className="glass p-6 rounded-[2rem] border-brand-500/20 bg-brand-500/5">
            <div className="flex items-center gap-3 mb-3">
              <Target className="text-brand-400 w-5 h-5" />
              <span className="font-bold">Next Milestone</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Earn 720 more points to reach <span className="text-white font-bold">Platinum Member</span> status.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressItem({ label, current, total, color }: any) {
  const percentage = (current / total) * 100;
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
        <span className="text-slate-500">{label}</span>
        <span className="text-slate-300">{current} / {total}</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}
