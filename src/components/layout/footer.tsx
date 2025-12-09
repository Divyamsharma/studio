import { Footprints } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-primary/40 bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <Footprints className="h-6 w-6 text-primary" />
            <span className="font-bold">Obsidian Walk</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            &copy; {year} Obsidian Walk. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Twitter
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Instagram
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
              Facebook
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
