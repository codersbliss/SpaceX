export interface SpaceXLaunch {
  id: string;
  name: string;
  date_utc: string;
  date_local: string;
  success: boolean | null;
  details: string | null;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    wikipedia: string | null;
    webcast: string | null;
    article: string | null;
  };
  rocket: {
    id: string;
    name: string;
  };
  flight_number: number;
  upcoming: boolean;
  auto_update: boolean;
}

export interface SpaceXRocket {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface LaunchFilters {
  searchTerm: string;
  year: string;
  successfulOnly: boolean;
  favoritesOnly: boolean;
}

export interface AppState {
  launches: SpaceXLaunch[];
  rockets: Record<string, SpaceXRocket>;
  filters: LaunchFilters;
  favorites: Set<string>;
  loading: boolean;
  error: string | null;
  selectedLaunch: SpaceXLaunch | null;
}