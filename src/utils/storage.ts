const FAVORITES_KEY = 'spacex-favorites';

export const getFavorites = (): Set<string> => {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) {
      return new Set(JSON.parse(stored));
    }
  } catch (error) {
    console.error('Error loading favorites from localStorage:', error);
  }
  return new Set();
};

export const saveFavorites = (favorites: Set<string>): void => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites)));
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
  }
};

export const toggleFavorite = (launchId: string, currentFavorites: Set<string>): Set<string> => {
  const newFavorites = new Set(currentFavorites);
  
  if (newFavorites.has(launchId)) {
    newFavorites.delete(launchId);
  } else {
    newFavorites.add(launchId);
  }
  
  saveFavorites(newFavorites);
  return newFavorites;
};