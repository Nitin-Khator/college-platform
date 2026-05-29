import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-in fade-in duration-500">
      <div className="text-blue-600 font-black text-9xl mb-4 tracking-tighter">404</div>
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Page Not Found</h1>
      <p className="text-xl text-slate-500 max-w-md mx-auto mb-8">
        Oops! We couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <Link href="/" className={buttonVariants({ size: "lg", className: "rounded-full shadow-lg px-8 text-lg font-bold" })}>
        <Search className="w-5 h-5 mr-2" /> Back to Home
      </Link>
    </div>
  );
}
