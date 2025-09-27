import React from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useDebounce } from '../hooks/useDebounce';

export const SearchFilters: React.FC = () => {
  const { state, dispatch } = useApp();
  const [localSearchTerm, setLocalSearchTerm] = React.useState(state.filters.searchTerm);
  
  // Debounce search term to avoid excessive API calls/filtering
  const debouncedSearchTerm = useDebounce(localSearchTerm, 300);

  // Update global search term when debounced value changes
  React.useEffect(() => {
    dispatch({ 
      type: 'UPDATE_FILTERS', 
      payload: { searchTerm: debouncedSearchTerm } 
    });
  }, [debouncedSearchTerm, dispatch]);

  // Get unique years from launches for year filter
  const availableYears = React.useMemo(() => {
    const years = state.launches
      .map(launch => new Date(launch.date_utc).getFullYear())
      .filter((year, index, arr) => arr.indexOf(year) === index)
      .sort((a, b) => b - a);
    return years;
  }, [state.launches]);

  const handleFilterChange = (filters: Partial<typeof state.filters>) => {
    dispatch({ type: 'UPDATE_FILTERS', payload: filters });
  };

  return (
    <div className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 py-4 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by mission name"
              value={localSearchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Year Filter */}
          <div>
            <select
              value={state.filters.year}
              onChange={(e) => handleFilterChange({ year: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="">All years</option>
              {availableYears.map(year => (
                <option key={year} value={year.toString()}>{year}</option>
              ))}
            </select>
          </div>

          {/* Toggle Filters */}
          <div className="flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={state.filters.successfulOnly}
                onChange={(e) => handleFilterChange({ successfulOnly: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
              />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Successful only</span>
            </label>
          </div>

          <div className="flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={state.filters.favoritesOnly}
                onChange={(e) => handleFilterChange({ favoritesOnly: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
              />
              <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Show favorites</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};