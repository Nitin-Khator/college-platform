"use client";

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CollegeCard } from '@/components/CollegeCard';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { College } from '@prisma/client';
import { Search, FilterX } from 'lucide-react';
import { useDebounce } from '@/hooks/use-debounce';

function CollegesContent() {
  const searchParams = useSearchParams();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [feesMax, setFeesMax] = useState([5000000]);
  
  const [stream, setStream] = useState(searchParams.get('stream') || searchParams.get('category') || 'All');
  const [ownership, setOwnership] = useState('All');
  
  const stateParam = searchParams.get('state');
  const [selectedStates, setSelectedStates] = useState<string[]>(stateParam ? stateParam.split(',') : []);
  
  const examParam = searchParams.get('exam');
  const [selectedExams, setSelectedExams] = useState<string[]>(examParam ? examParam.split(',') : []);
  const [sort, setSort] = useState('Rating');
  const [page, setPage] = useState(1);
  const [totalColleges, setTotalColleges] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const INDIAN_STATES = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Gujarat', 'West Bengal', 'Rajasthan', 'Telangana'];
  const EXAMS = ['JEE Main', 'JEE Advanced', 'NEET UG', 'CAT', 'CLAT', 'CUET UG', 'NIFT'];

  const toggleFilter = (setter: any, value: string) => {
    setter((prev: string[]) => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
    setPage(1);
  };

  const fetchColleges = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        fees_max: (feesMax?.[0] ?? 5000000).toString(),
      });
      if (debouncedSearch) params.append('search', debouncedSearch);
      if (stream !== 'All') params.append('stream', stream);
      if (ownership !== 'All') params.append('ownership', ownership);
      if (selectedStates.length > 0) params.append('state', selectedStates.join(','));
      if (selectedExams.length > 0) params.append('exam', selectedExams.join(','));
      if (sort !== 'Rating') params.append('sort', sort);

      const res = await fetch(`/api/colleges?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setColleges(data.colleges);
        setTotalPages(data.pagination.pages);
        setTotalColleges(data.pagination.total);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, feesMax, stream, ownership, sort, selectedStates, selectedExams]);

  // Sync from URL params on load if they change
  useEffect(() => {
    if (searchParams.get('stream')) setStream(searchParams.get('stream')!);
    if (searchParams.get('category')) setStream(searchParams.get('category')!);
    if (searchParams.get('search')) setSearchTerm(searchParams.get('search')!);
    if (searchParams.get('state')) setSelectedStates(searchParams.get('state')!.split(','));
    if (searchParams.get('exam')) setSelectedExams(searchParams.get('exam')!.split(','));
  }, [searchParams]);

  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  const CATEGORIES = ['All', 'Engineering', 'Medical', 'Commerce', 'Management', 'Law', 'Design', 'Arts', 'Architecture'];

  const [compareList, setCompareList] = useState<College[]>([]);

  const toggleCompare = (college: College) => {
    setCompareList(prev => {
      if (prev.find(c => c.id === college.id)) {
        return prev.filter(c => c.id !== college.id);
      }
      if (prev.length > 0 && prev[0].stream !== college.stream) {
        alert("You can only compare colleges of the same category (e.g. Engineering with Engineering only).");
        return prev;
      }
      if (prev.length >= 3) {
        alert("You can only compare up to 3 colleges at once.");
        return prev;
      }
      return [...prev, college];
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 pb-24 animate-in fade-in duration-500">
      <aside className="w-full md:w-64 shrink-0 space-y-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-gray-900">Filters & Sort</h3>
            <Button variant="ghost" size="sm" onClick={() => { setFeesMax([5000000]); setSearchTerm(''); setStream('All'); setOwnership('All'); setSort('Rating'); setSelectedStates([]); setSelectedExams([]); }} className="text-gray-500 hover:text-blue-600">
              <FilterX className="w-4 h-4 mr-2" /> Reset
            </Button>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Sort By</label>
              <select className="w-full border-gray-200 rounded-xl h-10 px-3 bg-gray-50" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
                <option value="Rating">Rating (Highest)</option>
                <option value="Rank">NIRF Rank</option>
                <option value="Fees">Fees (Lowest)</option>
                <option value="Placement">Placements (Highest)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <select className="w-full border-gray-200 rounded-xl h-10 px-3 bg-gray-50" value={stream} onChange={e => { setStream(e.target.value); setPage(1); }}>
                <option value="All">All Categories</option>
                <option value="Engineering">Engineering</option>
                <option value="Medical">Medical</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
                <option value="Law">Law</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Ownership</label>
              <select className="w-full border-gray-200 rounded-xl h-10 px-3 bg-gray-50" value={ownership} onChange={e => { setOwnership(e.target.value); setPage(1); }}>
                <option value="All">All Types</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">State / Location</label>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {INDIAN_STATES.map(state => (
                  <label key={state} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={selectedStates.includes(state)} onChange={() => toggleFilter(setSelectedStates, state)} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                    <span className="text-sm text-gray-600">{state}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">Accepted Exams</label>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {EXAMS.map(exam => (
                  <label key={exam} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={selectedExams.includes(exam)} onChange={() => toggleFilter(setSelectedExams, exam)} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                    <span className="text-sm text-gray-600">{exam}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">Max Fees</label>
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-1 rounded-md">₹{((feesMax?.[0] ?? 5000000) / 100000).toFixed(2)}L</span>
              </div>
              <Slider 
                value={feesMax} 
                onValueChange={(val) => { setFeesMax(val as number[]); setPage(1); }} 
                max={5000000} 
                step={50000} 
                className="py-2"
              />
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-grow min-w-0">
        <div className="mb-6 flex overflow-x-auto gap-2 pb-2 custom-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setStream(cat); setPage(1); }}
              className={`px-5 py-2 rounded-full whitespace-nowrap font-bold text-sm transition-all shadow-sm ${stream === cat ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white border-0' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mb-8 relative group flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full max-w-xl">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <Input 
              type="text"
              placeholder="Search for IITs, NITs, private universities..."
              className="pl-12 h-14 text-lg bg-white shadow-sm border-gray-200 rounded-xl focus-visible:ring-blue-500 transition-shadow"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
            />
          </div>
          <div className="text-sm font-bold text-slate-700 whitespace-nowrap bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-sm">
            Showing {totalColleges} {stream !== 'All' ? stream : ''} Colleges
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="flex flex-col space-y-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <Skeleton className="h-[125px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {colleges.map((college, index) => (
                <div key={college.id} className="animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                  <CollegeCard 
                    college={college} 
                    onCompareToggle={toggleCompare}
                    isCompared={!!compareList.find(c => c.id === college.id)}
                  />
                </div>
              ))}
            </div>
            
            {colleges.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 mt-6">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No colleges found</h3>
                <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
              </div>
            )}
            
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                <Button 
                  variant="outline" 
                  disabled={page === 1} 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="rounded-full px-6"
                >
                  Previous
                </Button>
                <div className="flex items-center px-4 font-medium text-gray-600 bg-white rounded-full border shadow-sm">
                  {page} <span className="mx-1 text-gray-400">/</span> {totalPages}
                </div>
                <Button 
                  variant="outline" 
                  disabled={page === totalPages} 
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="rounded-full px-6"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-200 shadow-[0_-8px_30px_rgb(0,0,0,0.05)] p-4 z-50 animate-in slide-in-from-bottom-full duration-300">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-4 items-center w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
              <span className="font-bold text-gray-900 whitespace-nowrap bg-gray-100 px-3 py-1 rounded-full text-sm">
                {compareList.length}/3 Selected
              </span>
              <div className="flex gap-2">
                {compareList.map(c => (
                  <div key={c.id} className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 shrink-0 shadow-sm">
                    <span className="max-w-[120px] truncate">{c.name}</span>
                    <button onClick={() => toggleCompare(c)} className="hover:text-indigo-900 hover:bg-indigo-100 rounded-full p-0.5 transition-colors">&times;</button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3 w-full sm:w-auto shrink-0">
              <Button variant="outline" className="flex-1 sm:flex-none border-gray-300" onClick={() => setCompareList([])}>Clear</Button>
              <Button 
                className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200"
                onClick={() => window.location.href = `/compare?ids=${compareList.map(c => c.id).join(',')}`}
                disabled={compareList.length < 2}
              >
                Compare Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-xl text-slate-500 font-bold">Loading colleges...</div>}>
      <CollegesContent />
    </Suspense>
  );
}
