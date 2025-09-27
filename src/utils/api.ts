import { SpaceXLaunch, SpaceXRocket } from '../types/spacex';

const API_BASE = 'https://api.spacexdata.com/v4';

export const fetchLaunches = async (): Promise<SpaceXLaunch[]> => {
  try {
    const response = await fetch(`${API_BASE}/launches`);
    if (!response.ok) {
      throw new Error(`Failed to fetch launches: ${response.statusText}`);
    }
    const data = await response.json();
    
    // Transform the API response to match our interface
    return data.map((launch: any) => ({
      id: launch.id,
      name: launch.name,
      date_utc: launch.date_utc,
      date_local: launch.date_local,
      success: launch.success,
      details: launch.details,
      links: {
        patch: {
          small: launch.links?.patch?.small || null,
          large: launch.links?.patch?.large || null,
        },
        wikipedia: launch.links?.wikipedia || null,
        webcast: launch.links?.webcast || null,
        article: launch.links?.article || null,
      },
      rocket: {
        id: launch.rocket,
        name: '', // Will be populated from rockets API
      },
      flight_number: launch.flight_number,
      upcoming: launch.upcoming,
      auto_update: launch.auto_update,
    }));
  } catch (error) {
    console.error('Error fetching launches:', error);
    throw error;
  }
};

export const fetchRockets = async (): Promise<SpaceXRocket[]> => {
  try {
    const response = await fetch(`${API_BASE}/rockets`);
    if (!response.ok) {
      throw new Error(`Failed to fetch rockets: ${response.statusText}`);
    }
    const data = await response.json();
    
    return data.map((rocket: any) => ({
      id: rocket.id,
      name: rocket.name,
      type: rocket.type,
      description: rocket.description,
    }));
  } catch (error) {
    console.error('Error fetching rockets:', error);
    throw error;
  }
};

export const fetchLaunchesWithRockets = async () => {
  const [launches, rockets] = await Promise.all([
    fetchLaunches(),
    fetchRockets(),
  ]);
  
  // Create rocket lookup map
  const rocketMap = rockets.reduce((acc, rocket) => {
    acc[rocket.id] = rocket;
    return acc;
  }, {} as Record<string, SpaceXRocket>);
  
  // Populate rocket names in launches
  const launchesWithRockets = launches.map(launch => ({
    ...launch,
    rocket: {
      ...launch.rocket,
      name: rocketMap[launch.rocket.id]?.name || 'Unknown Rocket',
    },
  }));
  
  return { launches: launchesWithRockets, rockets: rocketMap };
};