import type { ReactNode } from 'react';
import Header from './header';

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-8">
        {children}
      </main>
    </div>
  );
}
