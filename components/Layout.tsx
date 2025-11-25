import React, { ReactNode } from 'react';
import { Utensils } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  onReset: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onReset }) => {
  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center">
      <header className="w-full bg-gradient-to-r from-orange-500 to-red-500 shadow-lg sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onReset} className="flex items-center gap-2 text-white hover:text-orange-100 transition-colors">
            <div className="bg-white/20 p-2 rounded-full">
              <Utensils className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">YummyLog</h1>
          </button>
        </div>
      </header>
      
      <main className="w-full max-w-2xl px-4 py-6 flex-1 flex flex-col gap-6">
        {children}
      </main>

      <footer className="w-full py-6 text-center text-orange-400 text-sm mt-auto">
        <p>© 2024 YummyLog. Powered by NEIS Open API.</p>
      </footer>
    </div>
  );
};
