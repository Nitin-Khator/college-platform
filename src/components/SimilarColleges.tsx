"use client";

import { useEffect, useState } from 'react';
import { CollegeCard } from '@/components/CollegeCard';
import { College } from '@prisma/client';

export function SimilarColleges({ stream, currentId }: { stream: string, currentId: string }) {
  const [colleges, setColleges] = useState<College[]>([]);

  useEffect(() => {
    if (!stream) return;
    fetch(`/api/colleges?stream=${encodeURIComponent(stream)}&sort=Rating`)
      .then(res => res.json())
      .then(data => {
        if (data.colleges) {
          setColleges(data.colleges.filter((c: College) => c.id !== currentId).slice(0, 3));
        }
      });
  }, [stream, currentId]);

  if (colleges.length === 0) return null;

  return (
    <div className="mt-16 mb-8 border-t border-slate-200 pt-12 animate-in fade-in">
      <h3 className="text-2xl font-bold text-slate-900 mb-6">You May Also Like</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {colleges.map(college => (
          <CollegeCard key={college.id} college={college} />
        ))}
      </div>
    </div>
  );
}
