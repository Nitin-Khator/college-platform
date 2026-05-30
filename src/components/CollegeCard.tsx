import Link from 'next/link';
import { MapPin, Star, IndianRupee, Download, ChevronRight, Award } from 'lucide-react';
import { SaveCollegeButton } from './SaveCollegeButton';
import { CompareButton } from './CompareButton';

interface CollegeCardProps {
  college: any;
  onCompareToggle?: (college: any) => void;
  isCompared?: boolean;
  cutoffData?: any;
}

export function CollegeCard({ college, onCompareToggle, isCompared, cutoffData }: CollegeCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row relative">
      
      {/* Image Section */}
      <div className="w-full md:w-64 h-48 md:h-auto relative overflow-hidden shrink-0">
        <img 
          src={college.imageUrl || `https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400`} 
          alt={college.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Save Button */}
        <div className="absolute top-3 right-3">
          <SaveCollegeButton collegeId={college.id} />
        </div>

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {college.nirfRank && (
            <div className="bg-amber-500 text-white text-xs font-black px-2.5 py-1 rounded-md shadow-md uppercase tracking-wider">
              NIRF #{college.nirfRank}
            </div>
          )}
          {college.ownership && (
            <div className={`${college.ownership.toLowerCase().includes('govt') || college.ownership.toLowerCase().includes('government') ? 'bg-emerald-600' : 'bg-slate-600'} text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md uppercase tracking-wider`}>
              {college.ownership.includes('Gov') ? 'Govt' : 'Private'}
            </div>
          )}
        </div>
        
        {/* Top Exam Pill */}
        <div className="absolute bottom-3 left-3">
          <div className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-black px-2 py-1 rounded-full shadow-sm border border-white/50 uppercase tracking-widest flex items-center">
            <Award className="w-3 h-3 mr-1 text-indigo-600" />
            {college.stream === 'Engineering' ? 'JEE Main' : 
             college.stream === 'Medical' ? 'NEET UG' : 
             (college.stream === 'Commerce' || college.stream === 'Management') ? 'CAT / CUET' : 
             college.stream === 'Law' ? 'CLAT' : 
             college.stream === 'Design' ? 'NID / NIFT' : 'CUET UG'}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-4 mb-2">
            <Link href={`/college/${college.id}`}>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                {college.name}
              </h2>
            </Link>
            <div className="flex items-center bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg border border-amber-200/50 shrink-0">
              <Star className="w-4 h-4 mr-1 fill-amber-500 text-amber-500" />
              <span className="font-bold">{college.rating.toFixed(1)}</span>
            </div>
          </div>
          
          <div className="flex items-center text-slate-500 text-sm font-medium mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            {college.city && college.state ? `${college.city}, ${college.state}` : college.location}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5 border-y border-slate-100 py-4">
            <div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Fees / Yr</div>
              <div className="text-sm font-black text-slate-900">₹{(college.fees / 100000).toFixed(2)} L</div>
            </div>
            {college.avgPackage && (
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Avg Package</div>
                <div className="text-sm font-black text-emerald-600">{college.avgPackage} LPA</div>
              </div>
            )}
            {college.highestPackage && (
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">High Package</div>
                <div className="text-sm font-black text-indigo-600">{college.highestPackage > 100 ? `${(college.highestPackage/100).toFixed(2)} CR` : `${college.highestPackage} LPA`}</div>
              </div>
            )}
            {college.acceptanceRate && (
              <div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Acceptance</div>
                <div className="text-sm font-black text-slate-900">{college.acceptanceRate}%</div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-auto">
          <div className="flex flex-wrap gap-2">
            {cutoffData ? (
              <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-md border border-emerald-200">
                Predicted: Rank {cutoffData.openRank} - {cutoffData.closeRank}
              </div>
            ) : (
              <>
                {college.courses?.slice(0, 2).map((course: string, i: number) => (
                  <span key={i} className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full border border-slate-200">
                    {course}
                  </span>
                ))}
                {college.courses?.length > 2 && (
                  <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full border border-slate-200">
                    +{college.courses.length - 2} More
                  </span>
                )}
              </>
            )}
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto mt-4 sm:mt-0">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors border border-indigo-100">
              <Download className="w-4 h-4" /> Brochure
            </button>
            <Link href={`/college/${college.id}`} className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg shadow-indigo-600/20">
              View Info <ChevronRight className="w-4 h-4" />
            </Link>
            {onCompareToggle ? (
              <button 
                onClick={() => onCompareToggle(college)}
                className={`flex-1 sm:flex-none flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-bold transition-colors border ${isCompared ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
              >
                {isCompared ? 'Added to Compare' : '+ Compare'}
              </button>
            ) : (
              <CompareButton 
                collegeId={college.id} 
                className="flex-1 sm:flex-none flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-bold transition-colors border bg-white text-slate-700 border-slate-200 hover:bg-slate-50" 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
