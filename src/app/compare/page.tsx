"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { College } from '@prisma/client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { Scale, X } from 'lucide-react';

// Create a fallback for Suspense in Next.js 14+ for useSearchParams

function CompareContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const ids = searchParams.get('ids');
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ids) {
      // Sync URL to localStorage so we don't lose them on back navigation
      localStorage.setItem('compareIds', JSON.stringify(ids.split(',')));
      
      fetch(`/api/compare?ids=${ids}`)
        .then(res => res.json())
        .then(data => {
          setColleges(data);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [ids]);

  const removeCollege = (idToRemove: string) => {
    const currentIds = ids?.split(',') || [];
    const newIds = currentIds.filter(id => id !== idToRemove);
    localStorage.setItem('compareIds', JSON.stringify(newIds));
    if (newIds.length > 0) {
      router.push(`/compare?ids=${newIds.join(',')}`);
    } else {
      router.push('/compare');
    }
  };

  if (loading) return <div className="text-center py-24 text-xl animate-pulse text-blue-600 font-medium">Loading comparison...</div>;

  if (!ids || colleges.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Scale className="w-10 h-10 text-indigo-400" />
        </div>
        <h2 className="text-2xl font-bold mb-3 text-gray-900">No colleges selected to compare</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Go back to the colleges list and select up to 3 colleges to see them side-by-side.</p>
        <Link href="/" className={buttonVariants({ size: "lg", className: "rounded-full" })}>Go back to colleges</Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900 flex items-center justify-center gap-3">
        <Scale className="w-8 h-8 text-indigo-600" /> Compare Colleges
      </h1>
      <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-48 bg-gray-50 font-bold text-gray-900 border-r">Feature</TableHead>
              {colleges.map(c => (
                <TableHead key={c.id} className="text-center py-6 min-w-[200px] border-r last:border-r-0 relative group">
                  <button onClick={() => removeCollege(c.id)} className="absolute top-2 right-2 p-1 bg-red-50 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100">
                    <X className="w-4 h-4" />
                  </button>
                  <div className="font-bold text-xl text-gray-900 mb-4 px-4">{c.name}</div>
                  <div className="mt-2"><Link href={`/college/${c.id}`} className={buttonVariants({ size: "sm", variant: "default", className: "bg-indigo-600 hover:bg-indigo-700 shadow-md" })}>View Profile</Link></div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-gray-50/50">
              <TableCell className="font-semibold bg-gray-50/80 border-r text-gray-700">Location</TableCell>
              {colleges.map(c => <TableCell key={c.id} className="text-center text-md border-r last:border-r-0">{c.location}</TableCell>)}
            </TableRow>
            <TableRow className="hover:bg-gray-50/50">
              <TableCell className="font-semibold bg-gray-50/80 border-r text-gray-700">Annual Fees</TableCell>
              {colleges.map(c => <TableCell key={c.id} className="text-center text-md font-bold text-gray-900 border-r last:border-r-0">₹{(c.fees / 100000).toFixed(2)} Lakhs</TableCell>)}
            </TableRow>
            <TableRow className="hover:bg-gray-50/50">
              <TableCell className="font-semibold bg-gray-50/80 border-r text-gray-700">User Rating</TableCell>
              {colleges.map(c => <TableCell key={c.id} className="text-center text-md border-r last:border-r-0"><span className="inline-flex items-center font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{c.rating.toFixed(1)} / 5</span></TableCell>)}
            </TableRow>
            <TableRow className="hover:bg-gray-50/50">
              <TableCell className="font-semibold bg-gray-50/80 border-r text-gray-700">Placements</TableCell>
              {colleges.map(c => <TableCell key={c.id} className="text-center text-md text-gray-800 font-medium border-r last:border-r-0">{c.placements}</TableCell>)}
            </TableRow>
            <TableRow className="hover:bg-gray-50/50">
              <TableCell className="font-semibold bg-gray-50/80 border-r text-gray-700">Top Courses</TableCell>
              {colleges.map(c => (
                <TableCell key={c.id} className="text-center align-top border-r last:border-r-0">
                  <ul className="text-sm space-y-2 inline-block text-left">
                    {c.courses.slice(0,3).map(course => (
                      <li key={course} className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>{course}
                      </li>
                    ))}
                  </ul>
                </TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="text-center py-24 text-xl">Loading...</div>}>
      <CompareContent />
    </Suspense>
  );
}
