import { motion } from 'motion/react';
import { Laptop, Youtube, Briefcase, Bot, PenTool } from 'lucide-react';

const services = [
  {
    title: 'Freelancing',
    titleBn: 'ফ্রিল্যান্সিং',
    description: 'Learn market-leading skills like web development, graphic design, and digital marketing.',
    descriptionBn: 'শিখুন ডেভেলপমেন্ট, ডিজাইন ও ডিজিটাল মার্কেটিং টুলস।',
    icon: Laptop,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'YouTube Earning',
    titleBn: 'ইউটিউব ইনকাম',
    description: 'Master video content creation and monetization strategies for the local and global market.',
    descriptionBn: 'ভিডিও কন্টেন্ট এবং মনিটাইজেশন স্ট্র্যাটেজি আয়ত্ত করুন।',
    icon: Youtube,
    color: 'from-red-500 to-rose-400',
  },
  {
    title: 'Affiliate Marketing',
    titleBn: 'অ্যাফিলিয়েট মার্কেটিং',
    description: 'Promote products and earn commissions through leading platforms like Amazon and Daraz.',
    descriptionBn: 'অ্যামাজন বা দারাজ প্ল্যাটফর্মে কমিশন ভিত্তিক আয় করুন।',
    icon: Briefcase,
    color: 'from-emerald-500 to-teal-400',
  },
  {
    title: 'AI Tools',
    titleBn: 'এআই টুলস',
    description: 'Boost your productivity and simplify complex tasks using cutting-edge AI technologies.',
    descriptionBn: 'AI ব্যবহার করে আপনার কাজকে সহজ ও গতিশীল করুন।',
    icon: Bot,
    color: 'from-purple-500 to-indigo-400',
  },
  {
    title: 'Blogging',
    titleBn: 'ব্লগিং',
    description: 'Build a sustainable income stream through content writing and AdSense optimization.',
    descriptionBn: 'লেখালেখি এবং অ্যাডসেন্স অপ্টিমাইজেশনের মাধ্যমে আয় করুন।',
    icon: PenTool,
    color: 'from-orange-500 to-amber-400',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Our Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Digital Income Streams
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            আপনার জন্য উপযুক্ত সেক্টরটি বেছে নিন এবং যাত্রা শুরু করুন আজই।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl hover:border-brand-500/50 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} p-3 mb-6 shadow-lg`}>
                <item.icon className="w-full h-full text-white" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-brand-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-brand-400 font-medium mb-4">{item.titleBn}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {item.description}
              </p>
              <p className="text-slate-500 text-sm italic">
                {item.descriptionBn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
