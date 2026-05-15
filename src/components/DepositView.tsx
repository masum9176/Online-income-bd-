/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import React, { useState } from 'react';
import { CreditCard, Landmark, Plus, ArrowUpRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function DepositView() {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bkash');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const depositAmount = parseFloat(amount);
      const balance = parseFloat(localStorage.getItem('userBalance') || '0');
      
      localStorage.setItem('userBalance', (balance + depositAmount).toString());
      
      const history = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
      history.unshift({
        id: Date.now(),
        type: `Deposit (${method.toUpperCase()})`,
        amount: `+${depositAmount}`,
        date: new Date().toLocaleString(),
        status: 'Completed'
      });
      localStorage.setItem('transactionHistory', JSON.stringify(history));

      setIsSubmitting(false);
      alert('Deposit successful! Your balance has been updated.');
      setAmount('');
      window.dispatchEvent(new Event('balanceUpdate'));
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-gradient">Add Funds</h2>
        <p className="text-slate-500">আপনার ওয়ালেটে পয়েন্ট যুক্ত করুন (ডেমো সিস্টেম)।</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-[2.5rem] border-white/5 space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Select Payment Method</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <PaymentMethod 
                  id="bkash" 
                  label="bKash" 
                  active={method === 'bkash'} 
                  onClick={() => setMethod('bkash')} 
                />
                <PaymentMethod 
                  id="nagad" 
                  label="Nagad" 
                  active={method === 'nagad'} 
                  onClick={() => setMethod('nagad')} 
                />
                <PaymentMethod 
                  id="rocket" 
                  label="Rocket" 
                  active={method === 'rocket'} 
                  onClick={() => setMethod('rocket')} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Amount to Add</label>
              <div className="relative group">
                <Plus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-xl font-bold focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="0.00"
                  required
                />
              </div>
              <p className="px-1 text-xs text-slate-500 italic">This is a simulation. No real money will be charged.</p>
            </div>

            <div className="p-6 bg-brand-900/50 border border-brand-500/20 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Total Points</span>
                <span className="text-xl font-bold text-white">{amount || '0'} Points</span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between items-center text-sm">
                <span className="text-slate-500 italic">Demo Transaction Processing</span>
                <span className="text-brand-400 font-bold uppercase tracking-tighter">Verified</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 bg-brand-500 hover:bg-brand-600 text-white rounded-3xl font-bold text-xl transition-all flex items-center justify-center gap-3 shadow-2xl shadow-brand-500/30"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><CreditCard className="w-6 h-6" /> Complete Add Funds</>
              )}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <h4 className="text-lg font-display font-bold mb-6">Why add points?</h4>
            <div className="space-y-6">
              <FeatureItem label="Promote Content" desc="Use points to advertise your own videos or blogs." />
              <FeatureItem label="Unlock Courses" desc="Get access to exclusive high-level earning modules." />
              <FeatureItem label="Rank Boost" desc="Instantly upgrade your membership level." />
            </div>
          </div>

          <div className="glass p-6 rounded-[2rem] border-blue-500/20 bg-blue-500/5 flex items-start gap-4">
            <HelpCircle className="text-brand-400 w-5 h-5 shrink-0 mt-1" />
            <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-tighter font-bold">
              Deposits are usually reflected within minutes. If you face any issues, contact our support team immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentMethod({ label, active, onClick }: any) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-6 rounded-2xl flex flex-col items-center gap-3 transition-all border ${
        active 
          ? 'bg-brand-500/20 border-brand-500 text-brand-400' 
          : 'bg-white/5 border-white/10 text-slate-500 hover:border-white/20'
      }`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${active ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-500'}`}>
        < Landmark className="w-4 h-4" />
      </div>
      <span className="font-bold text-sm tracking-widest uppercase">{label}</span>
      {active && <ArrowUpRight className="w-3 h-3 absolute top-3 right-3" />}
    </button>
  );
}

function FeatureItem({ label, desc }: any) {
  return (
    <div className="flex gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0" />
      <div>
        <p className="font-bold text-sm text-white">{label}</p>
        <p className="text-xs text-slate-500 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
