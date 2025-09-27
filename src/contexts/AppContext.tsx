import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, LaunchFilters, SpaceXLaunch } from '../types/spacex';
import { fetchLaunchesWithRockets } from '../utils/api';
import { getFavorites, toggleFavorite } from '../utils/storage';

type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_LAUNCHES_SUCCESS'; payload: { launches: SpaceXLaunch[]; rockets: Record<string, any> } }
  | { type: 'UPDATE_FILTERS'; payload: Partial<LaunchFilters> }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'SET_SELECTED_LAUNCH'; payload: SpaceXLaunch | null }
  | { type: 'LOAD_FAVORITES'; payload: Set<string> };

const initialState: AppState = {
  launches: [],
  rockets: {},
  filters: {
    searchTerm: '',
    year: '',
    successfulOnly: false,
    favoritesOnly: false,
  },
  favorites: new Set(),
  loading: true,
  error: null,
  selectedLaunch: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_LAUNCHES_SUCCESS':
      return {
        ...state,
        launches: action.payload.launches,
        rockets: action.payload.rockets,
        loading: false,
        error: null,
      };
    
    case 'UPDATE_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    
    case 'TOGGLE_FAVORITE':
      return {
        ...state,
        favorites: toggleFavorite(action.payload, state.favorites),
      };
    
    case 'SET_SELECTED_LAUNCH':
      return { ...state, selectedLaunch: action.payload };
    
    case 'LOAD_FAVORITES':
      return { ...state, favorites: action.payload };
    
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  filteredLaunches: SpaceXLaunch[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Load favorites from localStorage
    const favorites = getFavorites();
    dispatch({ type: 'LOAD_FAVORITES', payload: favorites });

    // Fetch launches and rockets
    const loadData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const data = await fetchLaunchesWithRockets();
        dispatch({ type: 'SET_LAUNCHES_SUCCESS', payload: data });
      } catch (error) {
        dispatch({ 
          type: 'SET_ERROR', 
          payload: error instanceof Error ? error.message : 'Failed to load data' 
        });
      }
    };

    loadData();
  }, []);

  // Computed filtered launches
  const filteredLaunches = React.useMemo(() => {
    let filtered = state.launches;

    // Search filter
    if (state.filters.searchTerm) {
      const searchTerm = state.filters.searchTerm.toLowerCase();
      filtered = filtered.filter(launch =>
        launch.name.toLowerCase().includes(searchTerm)
      );
    }

    // Year filter
    if (state.filters.year) {
      filtered = filtered.filter(launch => {
        const launchYear = new Date(launch.date_utc).getFullYear().toString();
        return launchYear === state.filters.year;
      });
    }

    // Successful launches only
    if (state.filters.successfulOnly) {
      filtered = filtered.filter(launch => launch.success === true);
    }

    // Favorites only
    if (state.filters.favoritesOnly) {
      filtered = filtered.filter(launch => state.favorites.has(launch.id));
    }

    // Sort by date (newest first)
    return filtered.sort((a, b) => 
      new Date(b.date_utc).getTime() - new Date(a.date_utc).getTime()
    );
  }, [state.launches, state.filters, state.favorites]);

  return (
    <AppContext.Provider value={{ state, dispatch, filteredLaunches }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};