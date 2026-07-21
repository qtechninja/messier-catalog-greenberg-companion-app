import { useEffect } from 'react';
import { X, ExternalLink, Star, Eye, Camera } from 'lucide-react';
import ObjectImage from './ObjectImage';
import { useProgress } from '../contexts/ProgressContext';
import TypeBadge from './TypeBadge';

export default function ObjectDetailPanel({ object, onClose }) {
  const { observed, imaged, toggleObserved, toggleImaged } = useProgress();

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const isObserved = observed.has(object.messier_id);
  const isImaged = imaged.has(object.messier_id);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-y-auto"
        style={{ animation: 'slideInRight 0.3s ease-out' }}
        role="dialog"
        aria-label={`Detail for ${object.messier_id}`}
      >
        {/* Hero image */}
        <div className="relative h-56 flex-shrink-0">
          <ObjectImage objectType={object.object_type} messierId={object.messier_id} size="hero" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-4">
            <span className="text-3xl font-black text-white drop-shadow-lg">{object.messier_id}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 space-y-5">
          {/* Title */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {object.common_name || object.messier_id}
            </h2>
            {object.common_name && (
              <p className="text-sm text-gray-500 mt-0.5">{object.messier_id}</p>
            )}
          </div>

          {/* Type badge */}
          <TypeBadge type={object.object_type} />

          {/* Data row */}
          <div className="flex flex-wrap gap-4 py-3 border-y border-gray-100 text-sm">
            <div>
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Constellation</p>
              <p className="font-semibold text-gray-900 mt-0.5">{object.constellation}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Distance</p>
              <p className="font-semibold text-gray-900 mt-0.5">{object.distance || '—'}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Type</p>
              <p className="font-semibold text-gray-900 mt-0.5">{object.object_type}</p>
            </div>
          </div>

          {/* Observed / Imaged toggles */}
          <div className="flex gap-3">
            <button
              onClick={() => toggleObserved(object.messier_id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 font-medium text-sm transition-all duration-150 ${
                isObserved
                  ? 'bg-amber-50 border-amber-400 text-amber-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300 hover:bg-amber-50/50'
              }`}
            >
              <Eye className={`w-4 h-4 ${isObserved ? 'fill-amber-400' : ''}`} />
              {isObserved ? 'Observed ✓' : 'Mark Observed'}
            </button>
            <button
              onClick={() => toggleImaged(object.messier_id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 font-medium text-sm transition-all duration-150 ${
                isImaged
                  ? 'bg-blue-50 border-blue-400 text-blue-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              <Camera className={`w-4 h-4 ${isImaged ? 'fill-blue-400' : ''}`} />
              {isImaged ? 'Imaged ✓' : 'Mark Imaged'}
            </button>
          </div>

          {/* Description */}
          {object.description && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{object.description}</p>
            </div>
          )}

          {/* Messier's quote */}
          {object.messiers_comment && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Messier's Notes</span>
              </div>
              <blockquote className="text-sm text-slate-700 italic leading-relaxed">
                "{object.messiers_comment}"
              </blockquote>
            </div>
          )}

          {/* External links */}
          <div className="pt-1">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">External Resources</h3>
            <div className="flex flex-col gap-2">
              {object.external_link_wikipedia && (
                <a
                  href={object.external_link_wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors group"
                >
                  <span>📖 Wikipedia</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
                </a>
              )}
              {object.external_link_seds && (
                <a
                  href={object.external_link_seds}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors group"
                >
                  <span>🔭 SEDS Database</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}
