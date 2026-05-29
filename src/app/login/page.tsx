"use client";

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn('credentials', { email, password, redirect: false });
    if (res?.error) {
      setError(res.error);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="max-w-md mx-auto py-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-0 shadow-2xl shadow-indigo-100/50 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-md">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Welcome Back</h1>
          <p className="text-blue-100 font-medium">Sign in to save colleges and compare</p>
        </div>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-4 bg-red-50 text-red-600 text-sm font-medium rounded-xl border border-red-100">{error}</div>}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Email Address</label>
              <Input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="h-14 text-md bg-gray-50 border-gray-200 focus-visible:ring-indigo-500 rounded-xl transition-shadow shadow-sm" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <Input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="h-14 text-md bg-gray-50 border-gray-200 focus-visible:ring-indigo-500 rounded-xl transition-shadow shadow-sm" placeholder="••••••••" />
            </div>
            <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all active:scale-[0.98]">Sign In</Button>
          </form>
          <div className="mt-8 text-center text-sm font-medium text-gray-500">
            Don't have an account? <Link href="/signup" className="text-indigo-600 hover:text-indigo-800 transition-colors">Sign up for free</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
