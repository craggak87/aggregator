import Link from "next/link";
import { Sprout } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-semibold tracking-tight">Ilaria Interiors - Admin</span>
          </Link>
          <nav>
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary">
              Înapoi la site
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
    </div>
  );
}
