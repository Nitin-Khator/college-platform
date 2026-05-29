"use client";

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { CollegeCard } from '@/components/CollegeCard';
import { College } from '@prisma/client';
import { Bookmark, UserCircle, Clock } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [savedColleges, setSavedColleges] = useState<College[]>([]);
  const [recentColleges, setRecentColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
    
    if (status === 'authenticated') {
      const storedRecent = JSON.parse(localStorage.getItem('recentColleges') || '[]');
      setRecentColleges(storedRecent);
      fetch('/api/user/saved')
        .then(res => res.json())
        .then(data => {
          if (data.savedColleges) {
            setSavedColleges(data.savedColleges.map((s: any) => s.college));
          }
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [status, router]);

  if (status === 'loading' || loading) return <div className="text-center py-24 text-lg font-medium text-slate-500 animate-pulse">Loading profile...</div>;
  if (!session) return null; // Will redirect

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 min-h-[70vh] animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-10 flex items-center gap-6">
        <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center shrink-0">
          <UserCircle className="w-12 h-12 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">My Profile</h1>
          <p className="text-slate-500 font-medium">{session.user?.email}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <Bookmark className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-slate-900">Saved Colleges</h2>
      </div>

      {savedColleges.length === 0 ? (
        <div className="text-center py-24 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
          <p className="text-slate-500 mb-6 text-lg font-medium">You haven't saved any colleges yet.</p>
          <Link href="/colleges" className={buttonVariants({ size: "lg", className: "rounded-full shadow-md" })}>Explore Colleges</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedColleges.map(college => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      )}

      {recentColleges.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-8 border-t border-slate-200 pt-10">
            <Clock className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">Recently Viewed</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentColleges.map(college => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
