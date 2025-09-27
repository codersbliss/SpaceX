import React from 'react';
import { X, Calendar, Rocket, ExternalLink, Globe, Play, FileText, Star } from 'lucide-react';
import { SpaceXLaunch } from '../types/spacex';
import { useApp } from '../contexts/AppContext';

interface MissionModalProps {
  launch: SpaceXLaunch;
  onClose: () => void;
}

export const MissionModal: React.FC<MissionModalProps> = ({ launch, onClose }) => {
  const { state, dispatch } = useApp();
  const isFavorite = state.favorites.has(launch.id);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  };

  const getSuccessStatus = (success: boolean | null, upcoming: boolean) => {
    if (upcoming) return { label: 'Upcoming', className: 'bg-blue-100 text-blue-800' };
    if (success === null) return { label: 'TBD', className: 'bg-gray-100 text-gray-800' };
    return success 
      ? { label: 'Success', className: 'bg-green-100 text-green-800' }
      : { label: 'Failed', className: 'bg-red-100 text-red-800' };
  };

  const handleFavoriteToggle = () => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: launch.id });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const status = getSuccessStatus(launch.success, launch.upcoming);

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{launch.name}</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleFavoriteToggle}
              className="text-gray-400 dark:text-gray-500 hover:text-yellow-500 transition-colors p-1"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star 
                className={`h-6 w-6 ${isFavorite ? 'fill-current text-yellow-500' : ''}`} 
              />
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Mission patch and basic info */}
          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            {launch.links.patch.large && (
              <div className="flex-shrink-0">
                <img
                  src={launch.links.patch.large}
                  alt={`${launch.name} mission patch`}
                  className="w-32 h-32 object-contain bg-gray-50 dark:bg-gray-700 rounded-lg p-2"
                />
              </div>
            )}
            
            <div className="flex-grow space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{formatDate(launch.date_local)}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                  <Rocket className="h-4 w-4 mr-2" />
                  <span>{launch.rocket.name}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span 
                  className={`px-3 py-1 rounded-full text-sm font-medium ${status.className}`}
                >
                  {status.label}
                </span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">Flight #{launch.flight_number}</span>
              </div>
            </div>
          </div>

          {/* Mission details */}
          {launch.details && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Mission Details</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{launch.details}</p>
            </div>
          )}

          {/* External links */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Links</h3>
            <div className="flex flex-wrap gap-3">
              {launch.links.wikipedia && (
                <a
                  href={launch.links.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  Wikipedia
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              )}

              {launch.links.webcast && (
                <a
                  href={launch.links.webcast}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Webcast
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              )}

              {launch.links.article && (
                <a
                  href={launch.links.article}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Article
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};