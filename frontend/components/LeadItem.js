import { useState, useEffect } from 'react';

const LeadItem = ({ lead, onEdit, onDelete }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const getStatusStyles = (status) => {
    switch (status) {
      case 'New':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Engaged':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Proposal Sent':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Closed-Won':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Closed-Lost':
        return 'bg-gray-50 text-gray-700 border-gray-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="px-8 py-5 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:scale-110 transition-transform">
            {lead.name.charAt(0).toUpperCase()}
          </div>
          <div className="ml-4">
            <div className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {lead.name}
            </div>
            <div className="text-sm text-gray-500">
              {lead.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-8 py-5 whitespace-nowrap">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyles(lead.status)}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getStatusStyles(lead.status).split(' ')[1].replace('text-', 'bg-')}`}></span>
          {lead.status}
        </span>
      </td>
      <td className="px-8 py-5 whitespace-nowrap text-sm text-gray-500 tabular-nums">
        {mounted && lead.createdAt ? new Date(lead.createdAt).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }) : null}
      </td>
      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onEdit}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="Edit Lead"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this lead?')) {
                onDelete();
              }
            }}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Delete Lead"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default LeadItem;
