import { Telescope } from 'lucide-react';

export default function EmptyState({ title = 'No objects found', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Telescope className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
      {message && <p className="text-sm text-gray-500 max-w-xs mb-4">{message}</p>}
      {action && (
        <button onClick={action.onClick} className="btn-secondary text-sm">
          {action.label}
        </button>
      )}
    </div>
  );
}
