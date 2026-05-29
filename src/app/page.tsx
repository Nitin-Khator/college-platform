import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { CollegeCard } from '@/components/CollegeCard';
import { HeroSearch } from '@/components/HeroSearch';
import { NirfRankings } from '@/components/NirfRankings';
import prisma from '@/lib/prisma';
import { Search, GraduationCap, Users, BookOpen, Calendar, BellRing, Target, Scale, Palette, HeartPulse, Building2, Briefcase, TrendingUp, MapPin } from 'lucide-react';
import { TopCategoryTabs } from '@/components/TopCategoryTabs';
import { TypewriterEffect } from '@/components/TypewriterEffect';
import { ScrollRevealFeature } from '@/components/ScrollRevealFeature';
import { StatCounter } from '@/components/StatCounter';

export default async function HomePage() {
  const allColleges = await prisma.college.findMany({
    orderBy: { rating: 'desc' },
  });
  
  const featuredColleges = allColleges.slice(0, 6);

  const topCategoryData = {
    Engineering: allColleges.filter(c => c.stream === 'Engineering').slice(0, 6),
    Medical: allColleges.filter(c => c.stream === 'Medical').slice(0, 6),
    Management: allColleges.filter(c => c.stream === 'Commerce' || c.stream === 'Management').slice(0, 6),
    Law: allColleges.filter(c => c.stream === 'Law').slice(0, 6),
    Design: allColleges.filter(c => c.stream === 'Design').slice(0, 6),
  };

  const states = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Rajasthan', 'Uttar Pradesh', 'Telangana', 'West Bengal', 'Gujarat', 'Madhya Pradesh'];
  const popularSearches = ['IIT Bombay', 'AIIMS Delhi', 'IIM Ahmedabad', 'Top Engineering Colleges', 'Medical Colleges Delhi', 'Law Colleges Bangalore', 'Design Colleges India', 'NIT Trichy', 'BITS Pilani', 'Top MBA Colleges'];
  
  const categoriesStrip = [
    { name: 'Engineering', icon: Target, color: 'from-purple-500 to-indigo-500', count: allColleges.filter(c => c.stream === 'Engineering').length },
    { name: 'Medical', icon: HeartPulse, color: 'from-emerald-400 to-teal-500', count: allColleges.filter(c => c.stream === 'Medical').length },
    { name: 'Management', icon: Briefcase, color: 'from-orange-400 to-amber-500', count: allColleges.filter(c => c.stream === 'Commerce' || c.stream === 'Management').length },
    { name: 'Law', icon: Scale, color: 'from-red-400 to-rose-500', count: allColleges.filter(c => c.stream === 'Law').length },
    { name: 'Design', icon: Palette, color: 'from-pink-400 to-fuchsia-500', count: allColleges.filter(c => c.stream === 'Design').length },
    { name: 'Arts', icon: BookOpen, color: 'from-blue-400 to-cyan-500', count: allColleges.filter(c => c.stream === 'Arts').length },
    { name: 'Architecture', icon: Building2, color: 'from-teal-400 to-emerald-500', count: allColleges.filter(c => c.stream === 'Architecture').length },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white">
      <div className="noise-bg"></div>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden py-32 sm:py-40 bg-[#0f1535]">
        {/* Animated Orbs */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        
        {/* Animated Particles */}
        <div className="particles-container">
          <ul className="m-0 p-0">
            {[...Array(20)].map((_, i) => (
              <li key={i} className="particle" />
            ))}
          </ul>
        </div>
        
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed bg-center opacity-[0.03] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center drop-shadow-lg">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 backdrop-blur-md text-sm font-bold text-indigo-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
            🎓 CampusCompass — Your One-Stop Solution for College Admissions
          </div>
          <h1 className="text-5xl sm:text-[72px] font-[800] tracking-tight mb-4 animate-in fade-in slide-in-from-bottom-6 duration-300 delay-75 fill-mode-both leading-tight">
            <span className="text-white">Find Your Perfect</span><br/>
            <TypewriterEffect />
          </h1>
          <p className="text-[20px] text-white/70 max-w-3xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-300 delay-150 fill-mode-both leading-relaxed">
            Compare 60+ top colleges, predict admissions with 2024 cutoffs, and make informed decisions
          </p>
          
          <HeroSearch />
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 animate-in fade-in duration-300 delay-200 fill-mode-both text-sm font-bold text-white/80">
            <span className="flex items-center gap-2"><div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">✓</div> Real 2024 Cutoff Data</span>
            <span className="flex items-center gap-2"><div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">✓</div> All Categories Covered</span>
            <span className="flex items-center gap-2"><div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">✓</div> Free to Use</span>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-20 -mt-16 mx-4 sm:mx-12 animate-in fade-in zoom-in-95 duration-300 delay-200 fill-mode-both">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, val: 60, suffix: '+', label: 'Top Colleges' },
              { icon: GraduationCap, val: 15, suffix: '+', label: 'Exam Types' },
              { icon: Users, val: 6, suffix: '', label: 'Categories' },
              { icon: Calendar, val: 2026, suffix: '', label: 'Admissions Open' }
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-[20px] border border-white/10 p-6 rounded-2xl text-center shadow-[0_8px_32px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-transform">
                <stat.icon className="w-8 h-8 mb-3 mx-auto text-indigo-400" />
                <div className="text-4xl font-black mb-1 text-white">
                  <StatCounter end={stat.val} suffix={stat.suffix} />
                </div>
                <div className="text-white/60 font-medium tracking-wide uppercase text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Browse Strip */}
      <section className="py-12 relative z-20 border-b border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-4 pb-4 custom-scrollbar justify-start md:justify-center">
            {categoriesStrip.map((cat, i) => (
              <Link key={i} href={`/colleges?stream=${cat.name === 'Management' ? 'Commerce' : cat.name}`} className="flex-shrink-0 group">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-5 py-3 flex items-center gap-3 hover:-translate-y-1 hover:bg-white/20 transition-all shadow-lg cursor-pointer">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-inner`}>
                    <cat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm tracking-wide">{cat.name}</div>
                    <div className="text-white/50 text-xs font-medium">{cat.count > 0 ? `${cat.count} Colleges` : 'View All'}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Colleges by Category Tabs */}
      <section className="py-20 relative z-10 bg-[#0F172A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white mb-3">Top Colleges by Category</h2>
            <p className="text-slate-400">Discover the highest rated institutions across major disciplines</p>
          </div>
          <TopCategoryTabs data={topCategoryData} />
        </div>
      </section>

      {/* Latest Updates & NIRF */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Updates Sidebar */}
            <div className="space-y-6">
              <div className="mb-6">
                <div className="text-xs font-bold tracking-widest text-indigo-400 uppercase mb-2">NEWS & ALERTS</div>
                <h2 className="text-4xl font-[800] text-white border-l-[3px] border-indigo-500 pl-4">Latest Updates</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-amber-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full uppercase">Alert</span>
                  <h4 className="font-bold text-white mt-3">JEE Main 2026 Session 2</h4>
                  <p className="text-sm text-slate-300 mt-1">Registration closing soon.</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-blue-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full uppercase">New</span>
                  <h4 className="font-bold text-white mt-3">JEE Advanced 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Scheduled for May 2026.</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-amber-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full uppercase">Alert</span>
                  <h4 className="font-bold text-white mt-3">NEET UG 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Exam in May 2026, register by March.</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-blue-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full uppercase">New</span>
                  <h4 className="font-bold text-white mt-3">CUET UG 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Applications open till April 2026.</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-emerald-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full uppercase">Info</span>
                  <h4 className="font-bold text-white mt-3">CAT 2025 Results</h4>
                  <p className="text-sm text-slate-300 mt-1">Declared in January 2026.</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-emerald-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full uppercase">Info</span>
                  <h4 className="font-bold text-white mt-3">CLAT 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Exam completed, results awaited.</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-blue-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full uppercase">New</span>
                  <h4 className="font-bold text-white mt-3">NIFT 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Situation test scheduled.</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-xl shadow-sm border border-white/10 p-5 border-l-[4px] border-l-blue-500 hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full uppercase">New</span>
                  <h4 className="font-bold text-white mt-3">BITSAT 2026</h4>
                  <p className="text-sm text-slate-300 mt-1">Registration open.</p>
                </div>

                <Link href="/exams" className="block text-center text-sm font-bold text-indigo-600 hover:text-indigo-800 pt-4">
                  View Full Exam Calendar &rarr;
                </Link>
              </div>
            </div>

            {/* NIRF Rankings */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">NIRF Rankings 2024</h2>
              </div>
              <NirfRankings />
            </div>

          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Featured Institutes</h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">Browse through some of the top-rated educational institutes in the country.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/colleges" className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full font-bold border-indigo-500/30 text-indigo-100 hover:bg-indigo-500/20 bg-indigo-500/10 backdrop-blur-sm px-8 transition-colors" })}>
              View All 100+ Colleges
            </Link>
          </div>
        </div>
      </section>
      {/* Why CampusCompass? */}
      <section className="py-24 relative z-10 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-white mb-4">Why CampusCompass?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to make the right college decision, all in one platform.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollRevealFeature delay={0}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl group feature-card cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(99,102,241,0.3)] feature-icon-box">
                  <Target className="w-7 h-7 text-white relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">AI-Powered Predictions</h3>
                <p className="text-slate-400 leading-relaxed">Get accurate college predictions based on real 2024 cutoff data, categorized by your specific rank, exam, category, and gender.</p>
              </div>
            </ScrollRevealFeature>
            
            <ScrollRevealFeature delay={150}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl group feature-card cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(59,130,246,0.3)] feature-icon-box">
                  <Scale className="w-7 h-7 text-white relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Compare Side by Side</h3>
                <p className="text-slate-400 leading-relaxed">Compare fees, placements, ratings, and facilities across multiple colleges to quickly identify the best fit for your career.</p>
              </div>
            </ScrollRevealFeature>
            
            <ScrollRevealFeature delay={300}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl group feature-card cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,158,11,0.3)] feature-icon-box">
                  <TrendingUp className="w-7 h-7 text-white relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">NIRF Rankings</h3>
                <p className="text-slate-400 leading-relaxed">Access official Ministry of Education NIRF 2024 rankings for all categories in one place, sorted intuitively.</p>
              </div>
            </ScrollRevealFeature>
            
            <ScrollRevealFeature delay={450}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl group feature-card cursor-pointer">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.3)] feature-icon-box">
                  <Calendar className="w-7 h-7 text-white relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Exam Calendar</h3>
                <p className="text-slate-400 leading-relaxed">Never miss a deadline with our continuously updated 2026 exam calendar featuring registration alerts and exam dates.</p>
              </div>
            </ScrollRevealFeature>
          </div>
        </div>
      </section>

      {/* Popular Searches & Browse by State */}
      <section className="py-20 relative z-10 border-t border-white/10 bg-gradient-to-b from-[#1E1B4B] to-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><Search className="w-6 h-6 mr-3 text-indigo-400"/> Popular Searches</h3>
            <div className="flex flex-wrap gap-3">
              {popularSearches.map((term, i) => (
                <Link key={i} href={`/colleges?search=${encodeURIComponent(term)}`}>
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${i % 3 === 0 ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500 hover:text-white' : i % 3 === 1 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500 hover:text-white'}`}>
                    {term}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><MapPin className="w-6 h-6 mr-3 text-pink-400"/> Browse by State</h3>
            <div className="flex flex-wrap gap-3">
              {states.map((state, i) => (
                <Link key={i} href={`/colleges?state=${encodeURIComponent(state)}`}>
                  <span className="inline-block px-5 py-2.5 rounded-full text-sm font-bold bg-white/5 text-slate-300 border border-white/10 hover:bg-white hover:text-slate-900 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all cursor-pointer">
                    {state}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          
        </div>
      </section>

    </div>
  );
}
