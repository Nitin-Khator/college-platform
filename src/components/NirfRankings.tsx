"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { College } from '@prisma/client';
import { Medal } from 'lucide-react';

export function NirfRankings() {
  const [activeTab, setActiveTab] = useState('Engineering');
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  
  const tabs = ['Engineering', 'Medical', 'Management', 'Law', 'Design'];
  
  useEffect(() => {
    setLoading(true);
    fetch(`/api/nirf?category=${activeTab}`)
      .then(res => res.json())
      .then(data => {
        setColleges(data.colleges || []);
        setLoading(false);
      });
  }, [activeTab]);

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden text-white animate-in fade-in slide-in-from-bottom-8 duration-700 shadow-[0_0_40px_rgba(0,0,0,0.2)]">
      <div className="p-6 border-b border-white/10 bg-white/5">
        <div className="flex overflow-x-auto gap-3 no-scrollbar pb-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]' 
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-6">
        {loading ? (
          <div className="text-center py-12 text-slate-500 animate-pulse">Loading rankings...</div>
        ) : colleges.length > 0 ? (
          <div className="space-y-4">
            {colleges.map((college, idx) => (
              <div key={college.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-500/30 transition-all group animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex items-center gap-5 w-full sm:w-1/2 mb-4 sm:mb-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black shrink-0 ${
                    idx === 0 ? 'bg-gradient-to-br from-amber-300 to-amber-600 text-amber-950 shadow-[0_0_20px_rgba(251,191,36,0.4)]' : 
                    idx === 1 ? 'bg-gradient-to-br from-slate-200 to-slate-400 text-slate-900 shadow-[0_0_20px_rgba(148,163,184,0.3)]' : 
                    idx === 2 ? 'bg-gradient-to-br from-orange-300 to-orange-600 text-orange-950 shadow-[0_0_20px_rgba(249,115,22,0.4)]' : 
                    'bg-white/10 text-white/80 border border-white/20'
                  }`}>
                    {idx < 3 ? <Medal className="w-6 h-6" /> : `#${college.nirfRank}`}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-white group-hover:text-indigo-300 transition-colors line-clamp-1">{college.name}</h4>
                    <p className="text-sm text-white/60">{college.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 w-full sm:w-auto pl-17 sm:pl-0">
                  <div className="w-32 hidden md:block">
                    <div className="flex justify-between text-xs text-white/60 mb-1.5 font-bold uppercase tracking-wider">
                      <span>Score</span>
                      <span className="text-white">{college.nirfScore?.toFixed(1) || 'N/A'}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-blue-400 h-1.5 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{ width: `${college.nirfScore || 0}%` }}></div>
                    </div>
                  </div>
                  
                  <Link href={`/college/${college.id}`} className="text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full transition-colors ml-auto sm:ml-0">
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500">
            No NIRF ranking data available for this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
