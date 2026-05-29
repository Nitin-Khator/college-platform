"use client";
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { UserCircle, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Logo } from './Logo';

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'bg-[#1C2333]/60 backdrop-blur-md border-white/10 shadow-lg' : 'bg-[#1C2333] border-transparent shadow-none'}`}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="relative group">
            <Link href="/colleges" className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors py-4">Colleges</Link>
            <div className="absolute top-10 left-0 w-64 bg-[#0F172A]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 z-50 translate-y-2 group-hover:translate-y-0">
              <Link href="/colleges?stream=Engineering" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">Top Engineering Colleges</Link>
              <Link href="/colleges?stream=Medical" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">Top Medical Colleges</Link>
              <Link href="/colleges?stream=Commerce" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">Top MBA Colleges</Link>
              <Link href="/colleges?stream=Law" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">Top Law Colleges</Link>
              <Link href="/colleges?stream=Design" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">Top Design Colleges</Link>
            </div>
          </div>
          <Link href="/compare" className="text-sm font-semibold text-white/70 hover:text-white transition-colors py-4">Compare</Link>
          <Link href="/predictor" className="text-sm font-semibold text-white/70 hover:text-white transition-colors py-4">Predictor</Link>
          <div className="relative group">
            <Link href="/exams" className="text-sm font-semibold text-white/70 group-hover:text-white transition-colors py-4">Exams</Link>
            <div className="absolute top-10 left-0 w-56 bg-[#0F172A]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2 z-50 translate-y-2 group-hover:translate-y-0">
              <Link href="/colleges?exam=JEE%20Main" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">JEE Main & Adv</Link>
              <Link href="/colleges?exam=NEET%20UG" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">NEET UG</Link>
              <Link href="/colleges?exam=CAT" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">CAT</Link>
              <Link href="/colleges?exam=CLAT" className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg font-semibold transition-colors">CLAT</Link>
            </div>
          </div>
          {session ? (
            <div className="flex items-center gap-4 ml-4 border-l border-white/20 pl-4">
              <Link href="/profile" className="flex items-center gap-2 text-white/90 hover:text-indigo-300 font-bold transition-colors">
                <UserCircle className="w-6 h-6 text-indigo-400" />
                <span>{session.user?.email?.split('@')[0] || 'Profile'}</span>
              </Link>
              <Button onClick={() => signOut()} variant="outline" size="sm" className="rounded-full border-white/20 text-white bg-white/5 hover:bg-white/10 font-bold">Logout</Button>
            </div>
          ) : (
            <div className="flex gap-2 ml-4 border-l border-white/20 pl-4">
              <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm", className: "rounded-full font-bold text-white hover:bg-white/10" })}>
                Login
              </Link>
              <Link href="/signup" className={buttonVariants({ size: "sm", className: "rounded-full font-bold bg-indigo-600 hover:bg-indigo-500 text-white border-0 shadow-[0_0_15px_rgba(99,102,241,0.4)]" })}>
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-white/80 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#0F172A]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl flex flex-col p-4 gap-4 z-50">
          <Link href="/colleges" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-white/90 p-2 hover:bg-white/10 rounded-lg">Colleges</Link>
          <Link href="/compare" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-white/90 p-2 hover:bg-white/10 rounded-lg">Compare</Link>
          <Link href="/predictor" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-white/90 p-2 hover:bg-white/10 rounded-lg">Predictor</Link>
          <Link href="/exams" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold text-white/90 p-2 hover:bg-white/10 rounded-lg">Exams</Link>
          
          <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
            {session ? (
              <>
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-indigo-400 font-bold p-2 hover:bg-white/10 rounded-lg">
                  <UserCircle className="w-6 h-6" /> My Profile
                </Link>
                <Button onClick={() => { signOut(); setMobileMenuOpen(false); }} variant="outline" className="w-full justify-start rounded-xl font-bold bg-white/5 border-white/20 text-white hover:bg-white/10">Logout</Button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className={buttonVariants({ variant: "outline", className: "w-full rounded-xl font-bold bg-white/5 border-white/20 text-white hover:bg-white/10" })}>Login</Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className={buttonVariants({ className: "w-full rounded-xl font-bold bg-indigo-600 text-white border-0 shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:bg-indigo-500" })}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
