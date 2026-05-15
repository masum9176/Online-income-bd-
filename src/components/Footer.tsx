import { Facebook, Twitter, Instagram, Youtube, Linkedin, DollarSign, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-10 bg-brand-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-500 p-2 rounded-lg">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                OnlineIncome<span className="text-brand-400">BD</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Leading the digital revolution in Bangladesh. Empowering thousands through 
              accessible knowledge and modern income strategies.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:bg-brand-500 hover:text-white transition-all shadow-sm">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 italic">Earn Money</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-brand-400">Freelancing Guide</a></li>
              <li><a href="#" className="hover:text-brand-400">Blogging Mastery</a></li>
              <li><a href="#" className="hover:text-brand-400">YouTube Success</a></li>
              <li><a href="#" className="hover:text-brand-400">Affiliate Networks</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 italic">Quick Links</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#about" className="hover:text-brand-400">Our Story</a></li>
              <li><a href="#services" className="hover:text-brand-400">Expertise</a></li>
              <li><a href="#contact" className="hover:text-brand-400">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-400">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 italic">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-4">Get the latest tips delivered to your inbox.</p>
            <div className="flex bg-white/5 border border-white/10 rounded-2xl p-2">
              <input 
                type="email" 
                placeholder="email@address.com" 
                className="bg-transparent border-none focus:ring-0 text-sm px-4 flex-1 text-slate-300"
              />
              <button className="bg-brand-500 hover:bg-brand-600 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-brand-500/20">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-xs">
          <p>© {currentYear} Online Income BD. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500" /> in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
