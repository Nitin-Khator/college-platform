"use client";

import { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function SaveCollegeButton({ collegeId, initialSaved = false }: { collegeId: string, initialSaved?: boolean }) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  // We can optionally fetch the exact save state on mount if we want to ensure accuracy
  useEffect(() => {
    if (!initialSaved) {
      fetch('/api/user/saved')
        .then(res => res.json())
        .then(data => {
          if (data.savedColleges) {
            const saved = data.savedColleges.some((c: any) => c.id === collegeId);
            setIsSaved(saved);
          }
        })
        .catch(() => {});
    }
  }, [collegeId, initialSaved]);

  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      setLoading(true);
      // Optimistic update
      setIsSaved(!isSaved);
      
      const res = await fetch('/api/user/save-college', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId }),
      });
      
      if (res.status === 401) {
        setIsSaved(isSaved); // Revert
        router.push('/login');
        return;
      }
      
      const data = await res.json();
      if (res.ok) {
        setIsSaved(data.saved);
      } else {
        // Revert on failure
        setIsSaved(!isSaved);
      }
    } catch (error) {
      setIsSaved(!isSaved); // Revert
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={toggleSave}
      disabled={loading}
      className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md border border-white/50 text-slate-700 hover:text-indigo-600 hover:scale-110 transition-all z-20"
      aria-label="Save College"
    >
      <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-indigo-600 text-indigo-600' : ''}`} />
    </button>
  );
}
