import Link from 'next/link';
import { Logo } from './Logo';
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0F] text-slate-300 pt-16 border-t border-white/10 relative overflow-hidden flex flex-col">
      <div className="noise-bg opacity-10"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed bg-center opacity-[0.03] mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group inline-flex">
              <Logo isFooter={true} />
            </Link>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              India's smartest college discovery platform. Find your dream college, predict admissions, and compare fees and placements across 100+ top institutions.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/colleges" className="hover:text-blue-400 transition-colors">Top Colleges</Link></li>
              <li><Link href="/predictor" className="hover:text-blue-400 transition-colors">College Predictor</Link></li>
              <li><Link href="/compare" className="hover:text-blue-400 transition-colors">Compare Colleges</Link></li>
              <li><Link href="/exams" className="hover:text-blue-400 transition-colors">Exams Calendar 2026</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/colleges?stream=Engineering" className="hover:text-blue-400 transition-colors">Engineering</Link></li>
              <li><Link href="/colleges?stream=Medical" className="hover:text-blue-400 transition-colors">Medical</Link></li>
              <li><Link href="/colleges?stream=Commerce" className="hover:text-blue-400 transition-colors">Commerce & Management</Link></li>
              <li><Link href="/colleges?stream=Law" className="hover:text-blue-400 transition-colors">Law</Link></li>
              <li><Link href="/colleges?stream=Design" className="hover:text-blue-400 transition-colors">Design</Link></li>
            </ul>
          </div>

        </div>
      </div>
      
      {/* New Footer Bar */}
      <div className="w-full bg-[#090e25] border-t border-[#1a2040] py-[22px] px-[24px]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[12px] md:text-[14px]">
          {/* Left */}
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Compass className="w-4 h-4 text-white" />
            <span className="text-white font-[500]">Campus Compass</span>
          </div>
          
          {/* Center */}
          <div className="flex items-center gap-1 text-[#6b739e] mb-4 md:mb-0">
            <span>Made with</span>
            <span className="text-[#e05a7a] animate-heartbeat inline-block">♥</span>
            <span>in India</span>
          </div>
          
          {/* Right */}
          <div className="flex items-center gap-1 text-[#6b739e]">
            <span>Contact:</span>
            <a href="mailto:nitin20260@gmail.com" className="text-[#a5abf0] hover:underline decoration-[#a5abf0] transition-all">
              nitin20260@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
