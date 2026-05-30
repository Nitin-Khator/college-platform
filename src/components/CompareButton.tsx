"use client";

import { useRouter } from 'next/navigation';

export function CompareButton({ collegeId, className }: { collegeId: string, className?: string }) {
  const router = useRouter();

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Read existing
    let storedIds: string[] = [];
    try {
      storedIds = JSON.parse(localStorage.getItem('compareIds') || '[]');
    } catch (e) {
      storedIds = [];
    }

    // Append if not present
    if (!storedIds.includes(collegeId)) {
      storedIds.push(collegeId);
    }

    // Limit to 3 max
    if (storedIds.length > 3) {
      storedIds = storedIds.slice(storedIds.length - 3);
    }

    // Save back
    localStorage.setItem('compareIds', JSON.stringify(storedIds));

    // Navigate
    router.push(`/compare?ids=${storedIds.join(',')}`);
  };

  return (
    <button onClick={handleCompare} className={className}>
      + Compare
    </button>
  );
}
