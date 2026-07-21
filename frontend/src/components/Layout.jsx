import { Link, useLocation } from 'react-router-dom';
import { Telescope, Star } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';
import MilestoneBadge from './MilestoneBadge';

export default function Layout({ children }) {
  const location = useLocation();
  const { observed, imaged, milestone, dismissMilestone } = useProgress();

  const navLinks = [
    { to: '/', label: 'Catalog' },
    { to: '/about', label: 'About' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center group-hover:bg-blue-400 transition-colors">
                <Telescope className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                Messier Catalog
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-3 text-xs font-medium">
                <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full">
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-slate-300">Observed</span>
                  <span className="text-white font-bold">{observed.size}/110</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full">
                  <span className="text-lg leading-none">📷</span>
                  <span className="text-slate-300">Imaged</span>
                  <span className="text-white font-bold">{imaged.size}/110</span>
                </div>
              </div>

              <nav className="flex items-center gap-1">
                {navLinks.map(({ to, label }) => {
                  const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
                  return (
                    <Link
                      key={to}
                      to={to}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Mobile progress bar */}
          <div className="sm:hidden pb-3 flex items-center gap-3 text-xs font-medium">
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full">
              <Star className="w-3 h-3 text-amber-400" />
              <span className="text-slate-300">Observed</span>
              <span className="text-white font-bold">{observed.size}/110</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full">
              <span className="text-base leading-none">📷</span>
              <span className="text-slate-300">Imaged</span>
              <span className="text-white font-bold">{imaged.size}/110</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {milestone && (
        <MilestoneBadge
          count={milestone.count}
          kind={milestone.kind}
          onDismiss={dismissMilestone}
        />
      )}
    </div>
  );
}
