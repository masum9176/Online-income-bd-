/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Play, Globe, Share2, ClipboardList, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const TASKS = [
  { id: 1, type: 'video', title: 'Watch Intro Video', category: 'Youtube', points: 200, icon: Play },
  { id: 2, type: 'website', title: 'Visit Sponsor Site', category: 'Web', points: 200, icon: Globe },
  { id: 3, type: 'share', title: 'Share on Facebook', category: 'Social', points: 200, icon: Share2 },
  { id: 4, type: 'survey', title: 'Quick User Survey', category: 'Survey', points: 200, icon: ClipboardList },
];

export default function TaskView() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [loadingTask, setLoadingTask] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('completedTasks');
    if (saved) setCompletedTasks(JSON.parse(saved));
  }, []);

  const handleComplete = (taskId: number) => {
    setLoadingTask(taskId);
    
    // Simulate task action
    setTimeout(() => {
      const newCompleted = [...completedTasks, taskId];
      setCompletedTasks(newCompleted);
      localStorage.setItem('completedTasks', JSON.stringify(newCompleted));
      
      // Update balance
      const currentBalance = parseFloat(localStorage.getItem('userBalance') || '0');
      const newBalance = currentBalance + 200;
      localStorage.setItem('userBalance', newBalance.toString());
      
      // Add to history
      const history = JSON.parse(localStorage.getItem('transactionHistory') || '[]');
      history.unshift({
        id: Date.now(),
        type: 'Task Reward',
        amount: '+200',
        date: new Date().toLocaleString(),
        status: 'Completed'
      });
      localStorage.setItem('transactionHistory', JSON.stringify(history));

      setLoadingTask(null);
      window.dispatchEvent(new Event('balanceUpdate'));
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-display font-bold text-gradient">Daily Earning Tasks</h2>
        <p className="text-slate-500">প্রতিটি টাস্ক সম্পন্ন করে ২০০ পয়েন্ট আয় করুন।</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TASKS.map((task) => {
          const isCompleted = completedTasks.includes(task.id);
          const Icon = task.icon;

          return (
            <motion.div 
              key={task.id}
              whileHover={{ y: -5 }}
              className={`glass p-6 rounded-[2rem] border-white/5 flex items-center justify-between gap-4 ${isCompleted ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20">
                  <Icon className="w-6 h-6 text-brand-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{task.title}</h4>
                  <p className="text-sm text-brand-400 font-medium">{task.category} • {task.points} Points</p>
                </div>
              </div>

              <button
                disabled={isCompleted || loadingTask === task.id}
                onClick={() => handleComplete(task.id)}
                className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
                  isCompleted 
                    ? 'bg-emerald-500/20 text-emerald-400 cursor-default' 
                    : 'bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                }`}
              >
                {loadingTask === task.id ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isCompleted ? (
                  <><CheckCircle2 className="w-5 h-5" /> Done</>
                ) : (
                  'Start Task'
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <div className="glass p-8 rounded-[2.5rem] border-brand-500/20 bg-brand-500/5">
        <h3 className="text-xl font-display font-bold mb-4">Task Instructions</h3>
        <ul className="space-y-3 text-slate-400 text-sm">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-brand-500 rounded-full mt-1.5 shrink-0" />
            টাস্ক শুরু করার পর ২ সেকেন্ড অপেক্ষা করুন।
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-brand-500 rounded-full mt-1.5 shrink-0" />
            প্রতিটি টাস্ক দিনে একবারই করা যাবে।
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-brand-500 rounded-full mt-1.5 shrink-0" />
            পয়েন্ট সাথে সাথেই আপনার ব্যালেন্সে যোগ হবে।
          </li>
        </ul>
      </div>
    </div>
  );
}
