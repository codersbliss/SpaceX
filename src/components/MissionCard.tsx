import React from 'react';
import { Star, ExternalLink, Calendar, Rocket } from 'lucide-react';
import { SpaceXLaunch } from '../types/spacex';
import { useApp } from '../contexts/AppContext';

interface MissionCardProps {
  launch: SpaceXLaunch;
  className?: string;
}

export const MissionCard: React.FC<MissionCardProps> = ({ launch, className = '' }) => {
  const { state, dispatch } = useApp();
  const isFavorite = state.favorites.has(launch.id);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getSuccessStatus = (success: boolean | null, upcoming: boolean) => {
    if (upcoming) return { label: 'Upcoming', className: 'bg-blue-100 text-blue-800' };
    if (success === null) return { label: 'TBD', className: 'bg-gray-100 text-gray-800' };
    return success 
      ? { label: 'Success', className: 'bg-green-100 text-green-800' }
      : { label: 'Failed', className: 'bg-red-100 text-red-800' };
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_FAVORITE', payload: launch.id });
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'SET_SELECTED_LAUNCH', payload: launch });
  };

  const status = getSuccessStatus(launch.success, launch.upcoming);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg dark:shadow-gray-900/20 transition-all duration-200 p-6 border border-transparent dark:border-gray-700 ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
          {launch.name}
        </h3>
        <button
          onClick={handleFavoriteToggle}
          className="text-gray-400 dark:text-gray-500 hover:text-yellow-500 transition-colors p-1"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Star 
            className={`h-5 w-5 ${isFavorite ? 'fill-current text-yellow-500' : ''}`} 
          />
        </button>
      </div>

      <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          {formatDate(launch.date_local)}
        </div>

        <div className="flex items-center">
          <Rocket className="h-4 w-4 mr-2" />
          {launch.rocket.name}
        </div>

        <div className="flex items-center space-x-2">
          <span 
            className={`px-2 py-1 rounded-full text-xs font-medium ${status.className}`}
          >
            {status.label}
          </span>
          <span className="text-gray-500 dark:text-gray-400">Flight #{launch.flight_number}</span>
        </div>

        <button
          onClick={handleViewDetails}
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mt-4"
        >
          View details
          <ExternalLink className="h-4 w-4 ml-1" />
        </button>
      </div>
    </div>
  );
};