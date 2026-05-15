/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import React, { useState } from 'react';
import { Landmark, Wallet, QrCode, ArrowDownRight, CreditCard } from 'lucide-react';

export default function WithdrawView() {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bkash');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const balance = parseFloat(localStorage.getItem('userBalance') || '0');
    const withdrawAmount = parseFloat(amount);

    if (withdrawAmount < 500) {
      alert('Minimum withdrawal amount is 500 points!');
      return;
    }

    if (withdrawAmount > balance) {
      alert('Insufficient balance!');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      // Deduct balance
      localStorage.setItem('userBalance', (balance - withdrawAmount).toString());
      
      // Add to history
      const history = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
      history.unshift({
        id: Date.now(),
        type: `Withdraw (${method.toUpperCase()})`,
        amount: `-${withdrawAmount}`,
        date: new Date().toLocaleString(),
        status: 'Pending'
      });
      localStorage.setItem('transactionHistory', JSON.stringify(history));

      setIsSubmitting(false);
      alert('Withdrawal request submitted successfully!');
      setAmount('');
      setPhone('');
      window.dispatchEvent(new Event('balanceUpdate'));
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-gradient">Withdraw Earnings</h2>
        <p className="text-slate-500">আপনার উপার্জিত অর্থ পছন্দের মাধ্যমে ক্যাশ-আউট করুন।</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="glass p-8 rounded-[2.5rem] border-white/5 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Withdraw Method</label>
                <div className="grid grid-cols-3 gap-3">
                  {['bkash', 'nagad', 'rocket'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={`py-3 rounded-xl font-bold uppercase text-xs transition-all border ${
                        method === m 
                          ? 'bg-brand-500/20 border-brand-500 text-brand-400' 
                          : 'bg-white/5 border-white/10 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Points Amount</label>
                <div className="relative group">
                  <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder="Min. 500"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Phone Number (Account)</label>
              <div className="relative group">
                <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="01XXXXXXXXX"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><ArrowDownRight className="w-6 h-6" /> Request Cashout</>
              )}
            </button>
          </form>

          <div className="glass p-6 rounded-[2rem] border-brand-500/20 bg-brand-500/5 flex items-center gap-4">
            <div className="p-3 bg-brand-500 rounded-2xl">
              <QrCode className="text-white w-6 h-6" />
            </div>
            <div>
              <p className="font-bold">Fast Transfer Enabled</p>
              <p className="text-sm text-slate-500">Your points will be converted to BDT automatically (100 Points = 10 BDT).</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-8 rounded-[2.5rem] border-white/5">
            <h4 className="text-lg font-display font-bold mb-6">Withdraw Rules</h4>
            <div className="space-y-4">
              <RuleItem label="Min. Withdraw" value="500 Pts" />
              <RuleItem label="Processing Time" value="24-48h" />
              <RuleItem label="Daily Limit" value="Once" />
              <RuleItem label="Admin Fee" value="0%" />
            </div>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border-emerald-500/20 bg-emerald-500/5">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="text-emerald-400 w-5 h-5" />
              <h4 className="font-bold text-emerald-400">Payment Verified</h4>
            </div>
            <p className="text-xs text-emerald-400/70 leading-relaxed">
              We process all withdrawals manually to ensure security. 
              Please double check your account number before submitting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RuleItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-white font-bold">{value}</span>
    </div>
  );
}
