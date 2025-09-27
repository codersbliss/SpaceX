import React from 'react';
import { MissionCard } from './MissionCard';
import { useApp } from '../contexts/AppContext';

export const MissionGrid: React.FC = () => {
  const { filteredLaunches, state } = useApp();

  if (filteredLaunches.length === 0 && !state.loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 text-lg mb-2">No missions found</div>
        <div className="text-gray-400 dark:text-gray-500 text-sm">
          Try adjusting your search or filter criteria
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {filteredLaunches.map((launch) => (
        <MissionCard key={launch.id} launch={launch} />
      ))}
    </div>
  );
};