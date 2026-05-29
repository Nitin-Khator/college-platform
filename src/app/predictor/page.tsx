"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CollegeCard } from '@/components/CollegeCard';
import { College } from '@prisma/client';
import { Calculator, CheckCircle2, Filter, Search, Award } from 'lucide-react';

const popularColleges: Record<string, string[]> = {
  'JEE Main': ['NIT Trichy', 'IIIT Hyderabad', 'DTU Delhi', 'NIT Surathkal', 'NSUT Delhi'],
  'JEE Advanced': ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IIT Kanpur', 'IIT Kharagpur'],
  'BITSAT': ['BITS Pilani', 'BITS Goa', 'BITS Hyderabad'],
  'NEET UG': ['AIIMS Delhi', 'JIPMER', 'CMC Vellore', 'AFMC Pune', 'MAMC Delhi'],
  'CAT': ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta', 'FMS Delhi', 'SPJIMR'],
  'CUET': ['SRCC Delhi', 'Hindu College', 'St. Stephens', 'LSR Delhi', 'Hansraj College'],
  'CLAT': ['NLSIU Bangalore', 'NALSAR Hyderabad', 'NLU Delhi', 'WBNUJS Kolkata', 'NLU Jodhpur'],
  'NIFT': ['NIFT Delhi', 'NIFT Mumbai', 'NIFT Bangalore', 'NIFT Chennai', 'NIFT Gandhinagar'],
};
const defaultColleges = ['IIT Bombay', 'AIIMS Delhi', 'IIM Ahmedabad', 'NLSIU Bangalore', 'NIFT Delhi'];

export default function PredictorPage() {
  const [exam, setExam] = useState('JEE Main');
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('General');
  const [gender, setGender] = useState('Neutral');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<College[] | null>(null);

  const [message, setMessage] = useState('');

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank || isNaN(Number(rank))) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/predictor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exam, rank: parseInt(rank), category, gender })
      });
      if (res.ok) {
        const data = await res.json();
        setResults(data.recommendedColleges);
        setMessage(data.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white">
      <div className="noise-bg"></div>
      
      {/* Dark Hero */}
      <section className="text-white pt-24 pb-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl backdrop-blur-md border border-white/20">
            <Calculator className="w-10 h-10 text-indigo-400" />
          </div>
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">AI Admission Predictor</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-12">Analyze 2024 cutoffs based on your exact category, gender, and rank to find your safe and reach colleges.</p>
          
          {/* How It Works 3-Steps */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 max-w-3xl mx-auto text-sm font-bold text-white/80 animate-in fade-in zoom-in-95 delay-300">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><Search className="w-5 h-5 text-indigo-400" /></div>
              <span>1. Enter Rank</span>
            </div>
            <div className="hidden sm:block w-16 h-0.5 bg-gradient-to-r from-white/10 to-white/30 border-0"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><Filter className="w-5 h-5 text-purple-400" /></div>
              <span>2. Apply Filters</span>
            </div>
            <div className="hidden sm:block w-16 h-0.5 bg-gradient-to-r from-white/30 to-white/10 border-0"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><CheckCircle2 className="w-5 h-5 text-emerald-400" /></div>
              <span>3. Get Matches</span>
            </div>
          </div>
        </div>
      </section>

      {/* Wizard Form */}
      <div className="max-w-4xl mx-auto px-4 -mt-24 relative z-20 w-full mb-16">
        <Card className="shadow-[0_0_50px_rgba(99,102,241,0.2)] border-white/10 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl animate-in fade-in duration-700 delay-200">
          <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 h-2 w-full"></div>
          <CardContent className="p-8 sm:p-12">
            <form onSubmit={handlePredict} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-white/70 uppercase tracking-wider">1. Select Exam</label>
                  <select 
                    className="w-full border-2 border-white/10 rounded-xl h-14 px-4 font-semibold text-white focus:ring-0 focus:border-indigo-500 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                    value={exam}
                    onChange={(e) => setExam(e.target.value)}
                  >
                    <optgroup label="Engineering" className="bg-slate-900 text-white">
                      <option value="JEE Main">JEE Main</option>
                      <option value="JEE Advanced">JEE Advanced</option>
                      <option value="BITSAT">BITSAT</option>
                      <option value="VITEEE">VITEEE</option>
                      <option value="SRMJEEE">SRMJEEE</option>
                    </optgroup>
                    <optgroup label="Medical" className="bg-slate-900 text-white">
                      <option value="NEET UG">NEET UG</option>
                    </optgroup>
                    <optgroup label="Commerce & Management" className="bg-slate-900 text-white">
                      <option value="CAT">CAT</option>
                      <option value="IPMAT">IPMAT</option>
                    </optgroup>
                    <optgroup label="Arts & Law" className="bg-slate-900 text-white">
                      <option value="CUET">CUET</option>
                      <option value="CLAT">CLAT</option>
                      <option value="NID">NID</option>
                      <option value="NIFT">NIFT</option>
                      <option value="CEED">CEED</option>
                    </optgroup>
                  </select>
                </div>
                
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-white/70 uppercase tracking-wider">2. Your Rank</label>
                  <Input 
                    type="number" 
                    placeholder="e.g. 5000" 
                    className="h-14 text-lg font-bold rounded-xl border-2 border-white/10 bg-white/5 text-white focus-visible:ring-0 focus-visible:border-indigo-500 transition-colors placeholder:text-white/30"
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-white/70 uppercase tracking-wider">3. Category</label>
                  <select 
                    className="w-full border-2 border-white/10 rounded-xl h-14 px-4 font-semibold text-white focus:ring-0 focus:border-indigo-500 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option className="bg-slate-900 text-white" value="General">General</option>
                    <option className="bg-slate-900 text-white" value="EWS">EWS (15% Relaxation)</option>
                    <option className="bg-slate-900 text-white" value="OBC-NCL">OBC-NCL (50% Relaxation)</option>
                    <option className="bg-slate-900 text-white" value="SC">SC (3x Relaxation)</option>
                    <option className="bg-slate-900 text-white" value="ST">ST (4x Relaxation)</option>
                    <option className="bg-slate-900 text-white" value="PwD">PwD (5x Relaxation)</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-bold text-white/70 uppercase tracking-wider">4. Gender</label>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setGender('Neutral')} className={`flex-1 h-14 rounded-xl font-bold border-2 transition-all ${gender === 'Neutral' ? 'border-indigo-500/50 bg-indigo-500/20 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]' : 'border-white/10 bg-white/5 text-white/50 hover:bg-white/10'}`}>Male / Neutral</button>
                    <button type="button" onClick={() => setGender('Female')} className={`flex-1 h-14 rounded-xl font-bold border-2 transition-all ${gender === 'Female' ? 'border-pink-500/50 bg-pink-500/20 text-pink-300 shadow-[0_0_15px_rgba(236,72,153,0.2)]' : 'border-white/10 bg-white/5 text-white/50 hover:bg-white/10'}`}>Female Only</button>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full h-16 text-lg font-bold rounded-2xl shadow-[0_0_20px_rgba(99,102,241,0.4)] bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 transition-all hover:-translate-y-1 text-white border-0" disabled={loading}>
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Running Prediction Algorithm...
                    </div>
                  ) : 'Predict My Colleges'}
                </Button>
              </div>
              
              {/* Popular Predictions Banner */}
              <div className="mt-8 pt-6 border-t border-white/10 text-center animate-in fade-in">
                <p className="text-xs text-white/50 font-bold uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
                  <Award className="w-4 h-4" /> Students like you got into
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {(popularColleges[exam] || defaultColleges).map((collegeName, idx) => (
                    <span key={idx} className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-default">
                      {collegeName}
                    </span>
                  ))}
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {results && (
        <div className="max-w-7xl mx-auto px-4 w-full pb-24 animate-in slide-in-from-bottom-8 duration-700 relative z-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              {results.length > 0 ? (
                <span>Found <span className="text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]">{results.length}</span> Matching Colleges</span>
              ) : (
                <span className="text-white/60">No Direct Matches Found</span>
              )}
            </h2>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm ${message.includes('better preparation') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
              <div className={`w-2 h-2 rounded-full ${message.includes('better preparation') ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500 animate-pulse'}`}></div>
              {message}
            </div>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {results.map((college: any) => (
                <CollegeCard key={college.id} college={college} cutoffData={college.cutoffData} />
              ))}
            </div>
          ) : (
            <div className="max-w-xl mx-auto text-center bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10 shadow-2xl">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-white/20">
                <Calculator className="w-10 h-10 text-white/50" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No colleges found in this rank range</h3>
              <p className="text-white/60">Try adjusting your rank or changing your category to see potential matches.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
