import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-6">Get in Touch</h2>
            <p className="text-slate-400 text-lg mb-10">
              Have a question or need specific guidance? Contact us today! <br />
              যেকোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন।
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 glass p-6 rounded-3xl">
                <div className="bg-brand-500/20 p-3 rounded-2xl">
                  <Mail className="text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Email Us</p>
                  <p className="text-lg font-medium">contact@onlineincomebd.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 glass p-6 rounded-3xl">
                <div className="bg-brand-500/20 p-3 rounded-2xl">
                  <Phone className="text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Call Us</p>
                  <p className="text-lg font-medium">+880 1700 000000</p>
                </div>
              </div>
              <div className="flex items-center gap-4 glass p-6 rounded-3xl">
                <div className="bg-brand-500/20 p-3 rounded-2xl">
                  <MapPin className="text-brand-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Office</p>
                  <p className="text-lg font-medium">Banani, Dhaka - 1213, Bangladesh</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-[3rem]"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-300">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-slate-300">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">Subject</label>
                <select className="w-full bg-brand-900 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-500 transition-colors appearance-none text-slate-300">
                  <option>Freelancing Course</option>
                  <option>Affiliate Marketing</option>
                  <option>YouTube Growth</option>
                  <option>General Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">Your Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-brand-500 transition-colors"
                  placeholder="How can we help?"
                />
              </div>
              <button className="w-full py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 group shadow-xl shadow-brand-500/20">
                Send Message
                <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
