const TYPE_STYLES = {
  'Galaxy':            'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Globular Cluster':  'bg-amber-50 text-amber-700 border-amber-200',
  'Open Cluster':      'bg-sky-50 text-sky-700 border-sky-200',
  'Nebula':            'bg-pink-50 text-pink-700 border-pink-200',
  'Planetary Nebula':  'bg-teal-50 text-teal-700 border-teal-200',
  'Supernova Remnant': 'bg-red-50 text-red-700 border-red-200',
  'Star Cloud':        'bg-violet-50 text-violet-700 border-violet-200',
  'Double Star':       'bg-gray-100 text-gray-600 border-gray-200',
  'Asterism':          'bg-blue-50 text-blue-700 border-blue-200',
};

export default function TypeBadge({ type, size = 'sm' }) {
  const styles = TYPE_STYLES[type] || 'bg-gray-100 text-gray-600 border-gray-200';
  const textSize = size === 'xs' ? 'text-xs px-1.5 py-0.5' : 'text-xs px-2.5 py-1';
  return (
    <span className={`inline-flex items-center rounded-full border font-medium ${textSize} ${styles}`}>
      {type}
    </span>
  );
}
