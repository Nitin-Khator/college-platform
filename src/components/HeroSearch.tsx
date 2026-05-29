"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSearch() {
  const router = useRouter();
  const [stream, setStream] = useState('All');
  const [degree, setDegree] = useState('All');
  const [location, setLocation] = useState('All');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (stream !== 'All') params.append('stream', stream);
    if (degree !== 'All') params.append('degree', degree);
    if (location !== 'All') params.append('state', location);
    
    router.push(`/colleges?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-3 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both mb-12 relative z-20">
      
      <div className="flex-1 flex items-center bg-white/10 rounded-2xl px-4 py-3 hover:bg-white/20 transition-colors">
        <GraduationCap className="w-6 h-6 text-indigo-300 mr-3" />
        <select 
          value={stream} 
          onChange={(e) => setStream(e.target.value)} 
          className="w-full bg-transparent text-white font-bold text-lg focus:outline-none appearance-none cursor-pointer placeholder-white/50"
        >
          <option value="All" className="text-slate-900">All Streams</option>
          <option value="Engineering" className="text-slate-900">Engineering</option>
          <option value="Medical" className="text-slate-900">Medical</option>
          <option value="Commerce" className="text-slate-900">MBA / Commerce</option>
          <option value="Law" className="text-slate-900">Law</option>
          <option value="Design" className="text-slate-900">Design</option>
        </select>
      </div>

      <div className="flex-1 flex items-center bg-white/10 rounded-2xl px-4 py-3 hover:bg-white/20 transition-colors">
        <MapPin className="w-6 h-6 text-indigo-300 mr-3" />
        <select 
          value={location} 
          onChange={(e) => setLocation(e.target.value)} 
          className="w-full bg-transparent text-white font-bold text-lg focus:outline-none appearance-none cursor-pointer placeholder-white/50"
        >
          <option value="All" className="text-slate-900">All India</option>
          <option value="Delhi" className="text-slate-900">Delhi NCR</option>
          <option value="Maharashtra" className="text-slate-900">Maharashtra</option>
          <option value="Karnataka" className="text-slate-900">Karnataka</option>
          <option value="Tamil Nadu" className="text-slate-900">Tamil Nadu</option>
          <option value="Telangana" className="text-slate-900">Telangana</option>
        </select>
      </div>

      <Button type="submit" className="bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-400 hover:to-blue-400 text-white font-black text-lg h-auto py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
        <Search className="w-5 h-5 mr-2" /> Search
      </Button>

    </form>
  );
}
