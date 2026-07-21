import { Telescope, BookOpen, Globe, Star } from 'lucide-react';

const FACTS = [
  { icon: '🔭', title: '110 Objects', text: 'Messier catalogued 110 deep-sky objects — galaxies, clusters, and nebulae — to help comet hunters avoid false positives.' },
  { icon: '📅', title: '1771–1781', text: 'The catalog was published across multiple editions, with the final additions made by Pierre Méchain, a colleague of Messier.' },
  { icon: '🌌', title: 'All object types', text: 'The catalog spans 9 object types: galaxies, globular clusters, open clusters, emission nebulae, planetary nebulae, a supernova remnant, star clouds, and even a double star.' },
  { icon: '⭐', title: 'M45 — The Pleiades', text: 'The Pleiades are the most familiar naked-eye object in the catalog, known to cultures worldwide for thousands of years.' },
];

const TYPE_COUNTS = [
  { type: 'Galaxy', count: 40, color: 'bg-indigo-500' },
  { type: 'Globular Cluster', count: 29, color: 'bg-amber-500' },
  { type: 'Open Cluster', count: 27, color: 'bg-sky-500' },
  { type: 'Nebula', count: 7, color: 'bg-pink-500' },
  { type: 'Planetary Nebula', count: 4, color: 'bg-teal-500' },
  { type: 'Other', count: 3, color: 'bg-gray-400' },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto">
          <Telescope className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">About This App</h1>
        <p className="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto">
          A companion for exploring the Messier catalog — 110 of the most spectacular deep-sky objects visible from the northern hemisphere.
        </p>
      </div>

      {/* Charles Messier */}
      <div className="card card-body">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Charles Messier (1730–1817)</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Charles Messier was a French astronomer who spent his career searching for comets. Frustrated by fuzzy objects that resembled comets but weren't, he began cataloguing them so fellow astronomers could avoid confusion. His catalog, first published in 1771, inadvertently became one of the most important references in observational astronomy.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mt-3">
              Ironically, Messier is now famous not for the comets he discovered, but for the catalog of objects he explicitly wanted people to <em>ignore</em>. Today the catalog includes the most photogenic and scientifically significant deep-sky objects: the Andromeda Galaxy, the Orion Nebula, the Pleiades, and many more.
            </p>
          </div>
        </div>
      </div>

      {/* Fun facts */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Catalog Highlights</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FACTS.map((fact) => (
            <div key={fact.title} className="card p-4 flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{fact.icon}</span>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{fact.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{fact.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Object type breakdown */}
      <div className="card card-body">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Object Type Breakdown</h2>
        <div className="space-y-3">
          {TYPE_COUNTS.map(({ type, count, color }) => (
            <div key={type} className="flex items-center gap-3">
              <div className="w-24 text-xs font-medium text-gray-600 text-right">{type}</div>
              <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${color} transition-all duration-500`}
                  style={{ width: `${(count / 40) * 100}%` }}
                />
              </div>
              <div className="w-6 text-xs font-bold text-gray-900">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How to use */}
      <div className="card card-body">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Star className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">How to Use This App</h2>
            <ul className="text-sm text-gray-600 space-y-2 leading-relaxed">
              <li>
                <strong>Browse & search</strong> the full 110-object catalog using the search bar or type-filter chips.
              </li>
              <li>
                <strong>Click any object</strong> to open the detail panel with a full description, historical notes, and external links.
              </li>
              <li>
                <strong>Track your progress</strong> by marking objects as <em>Observed</em> (👁) or <em>Imaged</em> (📷) using the toggles in the detail panel. Progress is saved in your browser.
              </li>
              <li>
                <strong>Earn milestone badges</strong> at 25, 50, 75, and 110 completions in either category.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* External resources */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Learn More</h2>
        <div className="space-y-2">
          <a
            href="https://en.wikipedia.org/wiki/Messier_object"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 card hover:bg-gray-50 transition-colors group"
          >
            <Globe className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
            <div>
              <p className="font-medium text-sm text-gray-800">Messier Objects — Wikipedia</p>
              <p className="text-xs text-gray-500">Complete overview of the catalog and its history</p>
            </div>
          </a>
          <a
            href="http://www.messier.seds.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 card hover:bg-gray-50 transition-colors group"
          >
            <Telescope className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
            <div>
              <p className="font-medium text-sm text-gray-800">SEDS Messier Database</p>
              <p className="text-xs text-gray-500">Detailed data, images, and observing notes for each object</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
