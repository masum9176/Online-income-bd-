import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'MD. Rakib Hasan',
    role: 'Top Rated Freelancer',
    quote: 'Online Income BD helped me land my first Upwork client within a month. The guidance was precise and professional.',
    quoteBn: 'এই প্ল্যাটফর্মের সঠিক গাইডলাইন আমাকে এক মাসের মধ্যেই প্রথম আপওয়ার্ক ক্লায়েন্ট পেতে সাহায্য করেছে।',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 2,
    name: 'Sharmin Akter',
    role: 'YouTube Content Creator',
    quote: 'The video editing and SEO strategies are game-changers. My channel viewership increased by 300% after following their tips.',
    quoteBn: 'এদের ভিডিও এডিটিং ও এসইও টিপস মেনে চলার পর আমার চ্যানেলের ভিউয়ারশিপ ৩০০% বৃদ্ধি পেয়েছে।',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 3,
    name: 'Arif Ahmed',
    role: 'Affiliate Marketer',
    quote: 'Passive income seemed impossible until I joined the affiliate marketing course. Now I earn consistently every month.',
    quoteBn: 'অ্যাফিলিয়েট মার্কেটিং কোর্সে যোগ দেওয়ার আগে প্যাসিভ ইনকাম অসম্ভব মনে হতো। এখন আমি প্রতি মাসে ইনকাম করছি।',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: 4,
    name: 'Nusrat Jahan',
    role: 'Full-time Blogger',
    quote: 'Blogging is about patience and right techniques. Online Income BD taught me both. My AdSense revenue is growing.',
    quoteBn: 'ব্লগিং হলো ধৈর্য আর সঠিক কৌশলের খেলা। অনলাইন ইনকাম বিডি আমাকে দুটিই শিখিয়েছে।',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    rating: 5
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const prevStep = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextStep = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextStep, 5000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <section className="py-24 relative overflow-hidden bg-brand-950">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative h-[600px] flex flex-col justify-center">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-400 font-bold tracking-widest uppercase text-xs mb-4"
          >
            Learner Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Join <span className="text-brand-400">Thousands</span> of Successes
          </motion.h2>
          <p className="text-slate-400">আমাদের সফল শিক্ষার্থীদের বাস্তব অভিজ্ঞতা</p>
        </div>

        <div className="relative h-full flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute w-full"
            >
              <div className="glass p-8 md:p-12 rounded-[3rem] border-white/20 shadow-2xl relative">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-brand-500/20" />
                
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="relative">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden border-2 border-brand-500/50 shadow-xl">
                      <img 
                        src={testimonials[index].image} 
                        alt={testimonials[index].name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-brand-500 p-2 rounded-xl">
                      <Star className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-brand-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-xl md:text-2xl font-medium text-white italic mb-6 leading-relaxed">
                      "{testimonials[index].quote}"
                    </p>
                    <p className="text-slate-400 text-sm mb-6 font-display italic">
                      {testimonials[index].quoteBn}
                    </p>
                    <div>
                      <h4 className="text-lg font-display font-bold text-brand-400">{testimonials[index].name}</h4>
                      <p className="text-slate-500 text-sm">{testimonials[index].role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 z-10">
            <button
              onClick={prevStep}
              className="p-4 glass rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextStep}
              className="p-4 glass rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
