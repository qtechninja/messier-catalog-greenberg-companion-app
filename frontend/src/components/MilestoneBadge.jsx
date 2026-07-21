import { useEffect } from 'react';
import { X } from 'lucide-react';

const MILESTONE_CONFIG = {
  25:  { emoji: '🌟', label: 'Quarter way there!', color: 'from-blue-600 to-indigo-600' },
  50:  { emoji: '🔭', label: 'Halfway through!', color: 'from-violet-600 to-purple-600' },
  75:  { emoji: '🚀', label: 'Three quarters done!', color: 'from-amber-500 to-orange-500' },
  110: { emoji: '🏆', label: 'Complete catalog!', color: 'from-emerald-500 to-teal-500' },
};

export default function MilestoneBadge({ count, kind, onDismiss }) {
  const config = MILESTONE_CONFIG[count] || { emoji: '⭐', label: 'Milestone!', color: 'from-blue-500 to-violet-500' };

  useEffect(() => {
    const timer = setTimeout(onDismiss, 6000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        className={`pointer-events-auto bg-gradient-to-br ${config.color} text-white rounded-2xl shadow-2xl p-8 mx-4 max-w-sm w-full text-center animate-bounce-in`}
        style={{ animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
      >
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors"
          style={{ position: 'absolute' }}
        >
          <X className="w-5 h-5" />
        </button>
        <div className="text-6xl mb-4">{config.emoji}</div>
        <div className="text-2xl font-bold mb-1">{config.label}</div>
        <div className="text-white/80 text-sm mb-3">
          You've {kind.toLowerCase()} <span className="font-bold text-white">{count}</span> of 110 Messier objects
        </div>
        <div className="text-3xl font-black tracking-tight">
          {kind} {count}/110
        </div>
        <button
          onClick={onDismiss}
          className="mt-5 bg-white/20 hover:bg-white/30 transition-colors px-6 py-2 rounded-lg text-sm font-medium"
        >
          Keep exploring
        </button>
      </div>
      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
