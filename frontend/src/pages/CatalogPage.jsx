import { useState, useEffect, useCallback } from 'react';
import { Search, X, Eye, Camera, SlidersHorizontal } from 'lucide-react';
import { api } from '../lib/api';
import { useProgress } from '../contexts/ProgressContext';
import ObjectImage from '../components/ObjectImage';
import TypeBadge from '../components/TypeBadge';
import ObjectDetailPanel from '../components/ObjectDetailPanel';
import EmptyState from '../components/ui/EmptyState';
import { LoadingGrid } from '../components/ui/Loading';

function ObjectCard({ object, onClick }) {
  const { observed, imaged } = useProgress();
  const isObserved = observed.has(object.messier_id);
  const isImaged = imaged.has(object.messier_id);

  return (
    <button
      onClick={() => onClick(object)}
      className="card text-left hover:shadow-md hover:border-primary-300 transition-all duration-200 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1"
    >
      <div className="aspect-square overflow-hidden rounded-t-xl">
        <ObjectImage objectType={object.object_type} messierId={object.messier_id} size="card" />
      </div>
      <div className="p-2.5">
        <div className="flex items-start justify-between gap-1 mb-1">
          <span className="text-xs font-black text-gray-900 tracking-tight">{object.messier_id}</span>
          <div className="flex items-center gap-1">
            {isObserved && (
              <span title="Observed" className="text-amber-500">
                <Eye className="w-3 h-3 fill-amber-400" />
              </span>
            )}
            {isImaged && (
              <span title="Imaged" className="text-blue-500">
                <Camera className="w-3 h-3 fill-blue-400" />
              </span>
            )}
          </div>
        </div>
        <p className="text-xs text-gray-600 truncate leading-tight mb-1.5">
          {object.common_name || <span className="text-gray-400 italic">{object.constellation}</span>}
        </p>
        <TypeBadge type={object.object_type} size="xs" />
      </div>
    </button>
  );
}

export default function CatalogPage() {
  const [objects, setObjects] = useState([]);
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedObject, setSelectedObject] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(t);
  }, [search]);

  // Load types once
  useEffect(() => {
    api.get('/types')
      .then((res) => setTypes(res.data))
      .catch(() => {});
  }, []);

  // Load objects when filters change
  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (selectedTypes.length === 1) params.set('type', selectedTypes[0]);

    api.get(`/objects?${params}`)
      .then((res) => {
        let data = res.data;
        // client-side multi-type filter when >1 type selected
        if (selectedTypes.length > 1) {
          data = data.filter((o) => selectedTypes.includes(o.object_type));
        }
        setObjects(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [debouncedSearch, selectedTypes]);

  const toggleType = useCallback((type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSearch('');
    setSelectedTypes([]);
  }, []);

  const hasFilters = search || selectedTypes.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Messier Catalog</h1>
        <p className="text-sm text-gray-500 mt-1">
          110 deep-sky objects catalogued by Charles Messier (1774–1781)
        </p>
      </div>

      {/* Search + filters */}
      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by name, type, or constellation…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9 pr-9"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Type filter chips */}
        {types.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="flex items-center gap-1 text-xs font-medium text-gray-500">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter:
            </span>
            {types.map((type) => {
              const active = selectedTypes.includes(type);
              return (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-150 ${
                    active
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-primary-400 hover:text-primary-600'
                  }`}
                >
                  {type}
                </button>
              );
            })}
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="px-2 py-1 text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors"
              >
                <X className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results count */}
      {!loading && !error && (
        <div className="mb-4 text-sm text-gray-500">
          {objects.length === 110 ? (
            <span>Showing all 110 objects</span>
          ) : (
            <span>
              Showing <span className="font-semibold text-gray-900">{objects.length}</span> of 110 objects
            </span>
          )}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <LoadingGrid />
      ) : error ? (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="text-red-600 font-medium mb-3">Failed to load objects</p>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-secondary text-sm">
            Retry
          </button>
        </div>
      ) : objects.length === 0 ? (
        <EmptyState
          title="No objects match your search"
          message="Try a different search term or remove some filters."
          action={{ label: 'Clear filters', onClick: clearFilters }}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {objects.map((object) => (
            <ObjectCard key={object.messier_id} object={object} onClick={setSelectedObject} />
          ))}
        </div>
      )}

      {/* Detail panel */}
      {selectedObject && (
        <ObjectDetailPanel
          object={selectedObject}
          onClose={() => setSelectedObject(null)}
        />
      )}
    </div>
  );
}
