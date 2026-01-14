import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-logo text-4xl font-bold text-primary">
            Vivid Harvest
          </span>
        </Link>
        <nav className="hidden md:flex">
          <Link
            href="#festivals"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Festivals
          </Link>
        </nav>
      </div>
    </header>
  );
}
