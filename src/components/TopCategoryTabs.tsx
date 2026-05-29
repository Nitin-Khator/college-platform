"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Star, MapPin, IndianRupee, ArrowRight } from 'lucide-react';
import { College } from '@prisma/client';

interface Props {
  data: {
    Engineering: College[];
    Medical: College[];
    Management: College[];
    Law: College[];
    Design: College[];
  };
}

export function TopCategoryTabs({ data }: Props) {
  const [activeTab, setActiveTab] = useState<keyof typeof data>('Engineering');
  const tabs = Object.keys(data) as (keyof typeof data)[];

  return (
    <div className="w-full">
      <div className="flex overflow-x-auto gap-2 pb-4 mb-6 custom-scrollbar justify-start md:justify-center">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-full whitespace-nowrap font-bold text-sm transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
        {data[activeTab].map((college, idx) => (
          <div key={college.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-colors flex flex-col h-full">
            <div className="flex p-4 gap-4">
              <div className="relative shrink-0">
                <img 
                  src={(college as any).imageUrl || `https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=200`} 
                  alt={college.name} 
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="absolute -top-2 -left-2 bg-indigo-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shadow-md">
                  {idx + 1}
                </div>
              </div>
              <div className="flex-1">
                <Link href={`/college/${college.id}`}>
                  <h4 className="font-bold text-white leading-tight mb-1 hover:text-indigo-300 line-clamp-2">{college.name}</h4>
                </Link>
                <div className="text-xs text-slate-400 flex items-center mb-2"><MapPin className="w-3 h-3 mr-1" /> {college.city || college.location}</div>
                <div className="flex items-center text-amber-400 text-xs font-bold bg-amber-400/10 w-max px-2 py-0.5 rounded-md">
                  <Star className="w-3 h-3 mr-1 fill-amber-400" /> {college.rating.toFixed(1)}
                </div>
              </div>
            </div>
            
            <div className="mt-auto border-t border-white/10 p-4 bg-black/20 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Fees/Yr</div>
                <div className="text-sm font-bold text-emerald-400 flex items-center">
                  <IndianRupee className="w-3 h-3 mr-0.5" /> {(college.fees / 100000).toFixed(2)} L
                </div>
              </div>
              <Link href={`/college/${college.id}`} className="text-sm font-bold text-indigo-400 flex items-center hover:text-indigo-300 transition-colors">
                View Details <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
