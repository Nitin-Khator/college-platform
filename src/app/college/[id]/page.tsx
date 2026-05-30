"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { College, Review, CutoffData } from '@prisma/client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, IndianRupee, Star, GraduationCap, Briefcase, Building, ShieldCheck, CheckCircle2, Users, Calendar, Globe, Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { SimilarColleges } from '@/components/SimilarColleges';
import { CompareButton } from '@/components/CompareButton';

type CollegeWithDetails = College & {
  reviews: (Review & { user: { email: string } })[];
  cutoffs: CutoffData[];
  courseDetails?: { name: string, duration: string, feesPerYear: number, eligibility: string }[];
};

export default function CollegePage() {
  const { id } = useParams() as { id: string };
  const [college, setCollege] = useState<CollegeWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { data: session } = useSession();
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    fetch(`/api/colleges/${id}`)
      .then(res => res.json())
      .then(data => {
        setCollege(data);
        setLoading(false);
        
        // Save to recently viewed
        if (data && data.id) {
          const recent = JSON.parse(localStorage.getItem('recentColleges') || '[]');
          const updated = [data, ...recent.filter((c: any) => c.id !== data.id)].slice(0, 5);
          localStorage.setItem('recentColleges', JSON.stringify(updated));
        }
      });
  }, [id]);

  const saveCollege = async () => {
    if (!session) return alert("Please login first");
    const res = await fetch('/api/user/save-college', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ collegeId: id })
    });
    const data = await res.json();
    alert(data.message);
  };

  if (loading) return <div className="text-center py-24 text-xl font-medium text-slate-500 animate-pulse">Loading college details...</div>;
  if (!college || (college as any).error) return <div className="text-center py-24 text-xl text-red-500">College not found.</div>;

  const image = (college as any).imageUrl || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200';

  return (
    <div className="w-full pb-16 bg-slate-50 animate-in fade-in duration-500">
      
      {/* Application Deadline Banner */}
      {showBanner && (
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-3 relative flex items-center justify-center text-sm font-bold shadow-md z-50">
          <Calendar className="w-5 h-5 mr-2 animate-pulse" />
          <span>Applications Open for 2026 Batch! Register before the deadline.</span>
          <button onClick={() => setShowBanner(false)} className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-black/10 rounded-full p-1 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full Width Hero */}
      <div className="w-full h-[60vh] min-h-[400px] relative mb-12">
        <img src={image} alt={college.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-3 mb-4">
              {college.stream && <span className="bg-indigo-600/90 backdrop-blur text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-indigo-500/50 uppercase tracking-wider">{college.stream}</span>}
              {college.ownership && <span className="bg-emerald-600/90 backdrop-blur text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-emerald-500/50 uppercase tracking-wider">{college.ownership}</span>}
              {college.nirfRank && <span className="bg-amber-500/90 backdrop-blur text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-amber-400/50 flex items-center uppercase tracking-wider"><ShieldCheck className="w-4 h-4 mr-1"/> NIRF #{college.nirfRank}</span>}
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md leading-tight">{college.name}</h1>
                <div className="flex flex-wrap items-center gap-6 text-slate-200 font-bold text-sm sm:text-base">
                  <span className="flex items-center"><MapPin className="w-5 h-5 mr-1.5 opacity-80" /> {college.location}</span>
                  <span className="flex items-center text-amber-400 bg-black/20 px-3 py-1 rounded-lg backdrop-blur border border-white/10"><Star className="w-5 h-5 mr-1.5 fill-amber-400" /> {college.rating.toFixed(1)} / 5.0</span>
                  <span className="flex items-center"><IndianRupee className="w-5 h-5 mr-1.5 opacity-80" /> {(college.fees / 100000).toFixed(2)} Lakhs/yr</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 shrink-0 sticky top-24 z-50">
                <Button onClick={saveCollege} size="lg" className="bg-white hover:bg-slate-100 text-indigo-700 font-bold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)] h-14 px-8 transition-transform hover:scale-105">
                  Save College
                </Button>
                <CompareButton 
                  collegeId={college.id} 
                  className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] h-14 px-8 transition-transform hover:scale-105" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="flex flex-wrap h-auto w-full mb-8 bg-transparent gap-2 p-0">
          {['overview', 'courses', 'placements', 'cutoffs', 'reviews', 'gallery', 'scholarships'].map((tab) => (
            <TabsTrigger key={tab} value={tab} className="capitalize rounded-full px-6 py-2.5 data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-md border border-slate-200 bg-white text-slate-600 text-sm sm:text-base font-semibold transition-all">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="text-xl text-slate-900">About the College</CardTitle></CardHeader>
                <CardContent className="pt-6"><p className="text-slate-700 leading-relaxed text-lg">{college.overview}</p></CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="text-xl text-slate-900">Quick Facts</CardTitle></CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><MapPin className="w-5 h-5 mr-2 text-slate-400"/> Location</div>
                    <span className="font-semibold text-slate-900 text-right w-1/2 truncate" title={college.location}>{college.location}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><Building className="w-5 h-5 mr-2 text-slate-400"/> Type</div>
                    <span className="font-semibold text-slate-900">{college.ownership || 'Private'}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><Clock className="w-5 h-5 mr-2 text-slate-400"/> Established</div>
                    <span className="font-semibold text-slate-900">1950</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><Users className="w-5 h-5 mr-2 text-slate-400"/> Total Students</div>
                    <span className="font-semibold text-slate-900">5,000+</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><Globe className="w-5 h-5 mr-2 text-slate-400"/> Website</div>
                    <a href="#" className="font-semibold text-indigo-600 hover:underline">Visit Site</a>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center text-slate-500"><Building className="w-5 h-5 mr-2 text-slate-400"/> Hostel</div>
                    <span className="font-semibold text-slate-900">{college.hostelAvailable ? 'Available' : 'Not Available'}</span>
                  </div>
                  {college.hostelAvailable && college.hostelFees && (
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center text-slate-500"><IndianRupee className="w-5 h-5 mr-2 text-slate-400"/> Hostel Fees</div>
                      <span className="font-semibold text-slate-900">₹{(college.hostelFees / 100000).toFixed(2)} L/yr</span>
                    </div>
                  )}
                  {college.campusSize && (
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center text-slate-500"><MapPin className="w-5 h-5 mr-2 text-slate-400"/> Campus Size</div>
                      <span className="font-semibold text-slate-900">{college.campusSize} Acres</span>
                    </div>
                  )}
                  {college.acceptanceRate && (
                    <div className="flex items-center justify-between pb-1">
                      <div className="flex items-center text-slate-500"><CheckCircle2 className="w-5 h-5 mr-2 text-slate-400"/> Acceptance Rate</div>
                      <span className="font-semibold text-slate-900">{college.acceptanceRate}%</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* COURSES TAB */}
        <TabsContent value="courses" className="animate-in slide-in-from-bottom-2 duration-300">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="flex items-center text-xl"><GraduationCap className="mr-2 w-6 h-6 text-blue-600" /> Offered Courses</CardTitle></CardHeader>
            <CardContent className="pt-6">
              {college.courseDetails && college.courseDetails.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 text-sm uppercase tracking-wider">
                        <th className="p-4 font-bold rounded-tl-xl">Course Name</th>
                        <th className="p-4 font-bold">Duration</th>
                        <th className="p-4 font-bold">1st Year Fees</th>
                        <th className="p-4 font-bold rounded-tr-xl">Eligibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      {college.courseDetails.map((course, idx) => (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-bold text-blue-700">{course.name}</td>
                          <td className="p-4 font-medium text-slate-600">{course.duration}</td>
                          <td className="p-4 font-bold text-slate-900">₹{(course.feesPerYear / 100000).toFixed(2)} Lakhs</td>
                          <td className="p-4 text-sm text-slate-600">{course.eligibility}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {college.courses.map((course, i) => (
                    <li key={i} className="flex items-center p-4 bg-white hover:bg-blue-50 transition-colors rounded-xl border border-slate-200 font-semibold text-slate-800 shadow-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                      {course}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* PLACEMENTS TAB */}
        <TabsContent value="placements" className="animate-in slide-in-from-bottom-2 duration-300 max-w-6xl mx-auto px-4 sm:px-6">
          <Card className="border-slate-200 shadow-sm rounded-3xl overflow-hidden mb-6">
            <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="flex items-center text-xl"><Briefcase className="mr-2 w-6 h-6 text-indigo-600" /> Placement Statistics {college.placementYear ? `(${college.placementYear})` : ''}</CardTitle></CardHeader>
            <CardContent className="pt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Salary Packages</h3>
                  
                  {/* CSS Bar Chart */}
                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                        <span>Highest Package</span>
                        <span className="text-indigo-600">{college.highestPackage ? (college.highestPackage > 100 ? `${(college.highestPackage/100).toFixed(2)} CR` : `${college.highestPackage} LPA`) : 'N/A'}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden relative">
                        <div className="bg-gradient-to-r from-indigo-400 to-blue-500 h-full rounded-full" style={{ width: college.highestPackage ? `${Math.min((college.highestPackage / 50) * 100, 100)}%` : '0%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                        <span>Average Package</span>
                        <span className="text-emerald-600">{college.avgPackage ? `${college.avgPackage} LPA` : 'N/A'}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden relative">
                        <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full" style={{ width: college.avgPackage ? `${Math.min((college.avgPackage / 50) * 100, 100)}%` : '0%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                        <span>Median Package</span>
                        <span className="text-purple-600">{college.medianPackage ? `${college.medianPackage} LPA` : 'N/A'}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden relative">
                        <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-full rounded-full" style={{ width: college.medianPackage ? `${Math.min((college.medianPackage / 50) * 100, 100)}%` : '0%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center mb-6 h-full flex flex-col justify-center">
                    <div className="text-slate-500 font-bold text-sm mb-2 uppercase tracking-widest">Overall Placement Rate</div>
                    <div className="text-5xl font-black text-slate-900">{college.placementPercent ? `${college.placementPercent}%` : 'N/A'}</div>
                  </div>
                </div>
              </div>
              
              {college.topRecruiters && college.topRecruiters.length > 0 && (
                <div className="mt-8 pt-8 border-t border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Top Recruiters</h3>
                  <div className="flex flex-wrap gap-3">
                    {college.topRecruiters.map((recruiter, idx) => (
                      <span key={idx} className="bg-white text-slate-700 px-5 py-2.5 rounded-xl text-sm font-bold border-2 border-slate-100 shadow-sm">{recruiter}</span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* CUTOFFS TAB */}
        <TabsContent value="cutoffs" className="animate-in slide-in-from-bottom-2 duration-300">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="text-xl">Past Cutoffs (2024)</CardTitle></CardHeader>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-600 text-sm uppercase tracking-wider">
                      <th className="p-4 font-bold rounded-tl-xl">Exam</th>
                      <th className="p-4 font-bold">Category</th>
                      <th className="p-4 font-bold">Gender</th>
                      <th className="p-4 font-bold">Opening Rank</th>
                      <th className="p-4 font-bold rounded-tr-xl">Closing Rank</th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.cutoffs.slice(0, 15).map((cutoff, idx) => (
                      <tr key={cutoff.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-slate-900">{cutoff.exam}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                            cutoff.category === 'General' ? 'bg-slate-200 text-slate-700' :
                            cutoff.category === 'OBC-NCL' ? 'bg-blue-100 text-blue-700' :
                            cutoff.category === 'SC' ? 'bg-purple-100 text-purple-700' :
                            cutoff.category === 'ST' ? 'bg-pink-100 text-pink-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {cutoff.category}
                          </span>
                        </td>
                        <td className="p-4 font-medium text-slate-600">{cutoff.gender}</td>
                        <td className="p-4 font-bold text-slate-900">{cutoff.openRank.toLocaleString()}</td>
                        <td className="p-4 font-bold text-slate-900">{cutoff.closeRank.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {college.cutoffs.length > 15 && (
                  <div className="text-center mt-4 text-sm text-slate-500 font-medium p-4 bg-slate-50 rounded-xl">
                    Showing top 15 cutoff records.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* REVIEWS TAB */}
        <TabsContent value="reviews" className="animate-in slide-in-from-bottom-2 duration-300">
          <div className="space-y-4">
            {college.reviews.length === 0 ? (
              <div className="text-center py-16 text-slate-500 bg-white rounded-3xl border border-dashed border-slate-300">
                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">No reviews yet</h3>
                <p>Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {college.reviews.map(review => (
                  <Card key={review.id} className="border-slate-200 shadow-sm rounded-2xl hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-slate-900">{review.user.email.split('@')[0]}</div>
                          <div className="text-xs text-slate-500 font-medium mt-1">{new Date(review.createdAt).toLocaleDateString()}</div>
                        </div>
                        <div className="flex items-center text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-md shadow-sm border border-amber-100">
                          <Star className="w-4 h-4 mr-1 fill-amber-500 text-amber-500" /> {review.rating}.0
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4"><p className="text-slate-700 leading-relaxed">{review.content}</p></CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
        {/* GALLERY TAB */}
        <TabsContent value="gallery" className="animate-in slide-in-from-bottom-2 duration-300">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="text-xl">Campus Gallery</CardTitle></CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-video rounded-xl overflow-hidden bg-slate-100 relative group">
                    <img 
                      src={`https://images.unsplash.com/photo-${['1541339907198-e08756dedf3f', '1562774053710-4c5b36e4f3a7', '1592289667793-1b20fb9ed3da', '1523050854058-8df90110c9f1', '1590403328475-47e9ce494109', '1546410531-36ebab58ac50'][i-1]}?auto=format&fit=crop&q=80&w=400`} 
                      alt="Campus" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SCHOLARSHIPS TAB */}
        <TabsContent value="scholarships" className="animate-in slide-in-from-bottom-2 duration-300">
          <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100"><CardTitle className="text-xl">Scholarships & Financial Aid</CardTitle></CardHeader>
            <CardContent className="pt-6">
              {college.scholarships ? (
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 leading-relaxed text-lg">{college.scholarships}</p>
                </div>
              ) : (
                <div className="text-center py-16 text-slate-500 bg-white rounded-3xl border border-dashed border-slate-300">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">Scholarship Data</h3>
                  <p>Detailed scholarship information is currently being updated by the administration.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <SimilarColleges stream={college.stream || ''} currentId={college.id} />
      
      </div>

      {/* Sticky Bottom Actions for Mobile */}
      <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-4 z-50 md:hidden flex gap-3 animate-in slide-in-from-bottom-full">
        <Button variant="outline" className="flex-1 font-bold border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 h-12">Brochure</Button>
        <Button className="flex-1 font-bold shadow-lg shadow-indigo-500/30 bg-indigo-600 hover:bg-indigo-700 h-12">Apply Now</Button>
      </div>
    </div>
  );
}
