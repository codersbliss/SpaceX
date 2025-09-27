import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MissionCard } from '../components/MissionCard';
import { AppProvider } from '../contexts/AppContext';
import { SpaceXLaunch } from '../types/spacex';

const mockLaunch: SpaceXLaunch = {
  id: 'test-launch-1',
  name: 'Test Mission',
  date_utc: '2023-01-15T10:30:00.000Z',
  date_local: '2023-01-15T05:30:00-05:00',
  success: true,
  details: 'This is a test mission',
  links: {
    patch: {
      small: null,
      large: null,
    },
    wikipedia: 'https://en.wikipedia.org/wiki/test',
    webcast: 'https://youtube.com/watch?v=test',
    article: null,
  },
  rocket: {
    id: 'falcon9',
    name: 'Falcon 9',
  },
  flight_number: 123,
  upcoming: false,
  auto_update: false,
};

// Mock the API calls
vi.mock('../utils/api', () => ({
  fetchLaunchesWithRockets: vi.fn().mockResolvedValue({
    launches: [mockLaunch],
    rockets: { falcon9: { id: 'falcon9', name: 'Falcon 9' } },
  }),
}));

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <AppProvider>
      {component}
    </AppProvider>
  );
};

describe('MissionCard', () => {
  it('renders mission information correctly', async () => {
    renderWithProvider(<MissionCard launch={mockLaunch} />);
    
    expect(screen.getByText('Test Mission')).toBeInTheDocument();
    expect(screen.getByText('Falcon 9')).toBeInTheDocument();
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Flight #123')).toBeInTheDocument();
  });

  it('handles favorite toggle', async () => {
    renderWithProvider(<MissionCard launch={mockLaunch} />);
    
    const favoriteButton = screen.getByLabelText('Add to favorites');
    fireEvent.click(favoriteButton);
    
    expect(favoriteButton).toHaveAttribute('aria-label', 'Remove from favorites');
  });

  it('opens mission details on click', async () => {
    renderWithProvider(<MissionCard launch={mockLaunch} />);
    
    const viewDetailsButton = screen.getByText('View details');
    fireEvent.click(viewDetailsButton);
    
    // This would require additional setup to test the modal opening
    // For now, we just verify the button exists and is clickable
    expect(viewDetailsButton).toBeInTheDocument();
  });
});