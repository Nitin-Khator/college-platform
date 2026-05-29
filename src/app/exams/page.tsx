"use client";

import { Calendar, BookOpen, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const exams = [
  {
    name: 'JEE Main 2026 (Session 1)',
    category: 'Engineering',
    date: 'January 2026',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'JEE Main 2026 (Session 2)',
    category: 'Engineering',
    date: 'April 2026',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'JEE Advanced 2026',
    category: 'Engineering',
    date: 'May 18 2026',
    status: 'Results Awaited',
    color: 'bg-orange-50 text-orange-700 border-orange-200'
  },
  {
    name: 'JEE Advanced Results',
    category: 'Engineering',
    date: 'June 9 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'JoSAA Counselling',
    category: 'Engineering',
    date: 'June 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'NEET UG 2026',
    category: 'Medical',
    date: 'May 4 2026',
    status: 'Results Awaited',
    color: 'bg-orange-50 text-orange-700 border-orange-200'
  },
  {
    name: 'NEET UG Results',
    category: 'Medical',
    date: 'June 14 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'NEET Counselling',
    category: 'Medical',
    date: 'July 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'BITSAT 2026',
    category: 'Engineering',
    date: 'May 2026',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'VITEEE 2026',
    category: 'Engineering',
    date: 'April 2026',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'CUET UG 2026',
    category: 'Multi-disciplinary',
    date: 'May 2026',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'CUET PG 2026',
    category: 'Multi-disciplinary',
    date: 'Ongoing',
    status: 'Registration Open',
    color: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    name: 'CLAT 2026',
    category: 'Law',
    date: 'December 2025',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'CLAT 2027',
    category: 'Law',
    date: 'September 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'CAT 2025',
    category: 'Commerce & Management',
    date: 'November 2025',
    status: 'Completed',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  {
    name: 'CAT 2026',
    category: 'Commerce & Management',
    date: 'November 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'NIFT 2027 Entrance',
    category: 'Design',
    date: 'October 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  },
  {
    name: 'NID DAT 2027',
    category: 'Design',
    date: 'October 2026',
    status: 'Upcoming',
    color: 'bg-green-50 text-green-700 border-green-200'
  }
];

export default function ExamsCalendarPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-500 min-h-[70vh]">
      <div className="text-center mb-12">
        <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <Calendar className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-4xl font-extrabold mb-4 text-slate-900 tracking-tight">2025-26 Exam Calendar</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Track important entrance exam dates, registration deadlines, and schedule your preparation effectively.</p>
      </div>

      <div className="grid gap-6 max-w-4xl mx-auto">
        {exams.map((exam, idx) => (
          <Card key={idx} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden rounded-2xl">
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row items-stretch">
                <div className={`p-6 sm:w-1/3 border-b sm:border-b-0 sm:border-r flex flex-col justify-center items-start sm:items-center text-center ${exam.color}`}>
                  <span className="text-sm font-bold uppercase tracking-wider mb-2 opacity-80">{exam.category}</span>
                  <div className="flex items-center sm:flex-col gap-2">
                    <Clock className="w-5 h-5 sm:w-8 sm:h-8 mb-0 sm:mb-2" />
                    <span className="font-semibold text-lg text-left sm:text-center leading-tight">{exam.date}</span>
                  </div>
                </div>
                <div className="p-6 sm:w-2/3 flex flex-col justify-center bg-white">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-slate-900">{exam.name}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className={`w-4 h-4 ${exam.status.includes('Open') ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span className={`text-sm font-bold ${exam.status.includes('Open') ? 'text-emerald-600' : 'text-slate-500'}`}>
                      {exam.status}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
