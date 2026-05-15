import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const points = [
    { en: 'Free quality resources for everyone', bn: 'সবার জন্য ফ্রি কোয়ালিটি রিসোর্স' },
    { en: 'Professional mentorship & guidelines', bn: 'প্রফেশনাল মেন্টরশিপ ও গাইডলাইন' },
    { en: 'Active community support', bn: 'অ্যাক্টিভ কমিউনিটি সাপোর্ট' },
    { en: 'Up-to-date market strategies', bn: 'আপ-টু-ডেট মার্কেট স্ট্র্যাটেজি' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-6"
            >
              <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl" />
              <div className="glass rounded-[3rem] p-1 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                  alt="Team collaboration" 
                  className="rounded-[2.8rem] w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl shadow-2xl border-white/20">
                <p className="text-3xl font-display font-bold text-brand-400">10k+</p>
                <p className="text-sm text-slate-400">Successful Learners</p>
              </div>
            </motion.div>
          </div>

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-4">About Us</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Your Trusted Partner in <br />
                <span className="text-brand-400">Digital Journey</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Online Income BD is Bangladesh's premier platform for digital career development. 
                We believe in empowering the youth through technology and knowledge. 
                <br />
                আমরা বিশ্বাস করি সঠিক গাইডলাইন পেলে আমাদের দেশের তরুণরা বিশ্বমানের ফ্রিল্যান্সার হতে পারে।
              </p>

              <div className="space-y-4">
                {points.map((point, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors group">
                    <CheckCircle2 className="w-6 h-6 text-brand-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-white group-hover:text-brand-300 transition-colors">{point.en}</p>
                      <p className="text-sm text-slate-500">{point.bn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
