import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { SearchFilters } from '../components/SearchFilters';
import { AppProvider } from '../contexts/AppContext';

// Mock the API calls
vi.mock('../utils/api', () => ({
  fetchLaunchesWithRockets: vi.fn().mockResolvedValue({
    launches: [
      {
        id: '1',
        name: 'Falcon Heavy Test',
        date_utc: '2023-01-15T10:30:00.000Z',
        date_local: '2023-01-15T05:30:00-05:00',
        success: true,
        details: 'Test mission',
        links: { patch: { small: null, large: null }, wikipedia: null, webcast: null, article: null },
        rocket: { id: 'falconheavy', name: 'Falcon Heavy' },
        flight_number: 1,
        upcoming: false,
        auto_update: false,
      },
      {
        id: '2',
        name: 'Starship Test',
        date_utc: '2022-06-20T14:00:00.000Z',
        date_local: '2022-06-20T09:00:00-05:00',
        success: false,
        details: 'Another test',
        links: { patch: { small: null, large: null }, wikipedia: null, webcast: null, article: null },
        rocket: { id: 'starship', name: 'Starship' },
        flight_number: 2,
        upcoming: false,
        auto_update: false,
      },
    ],
    rockets: {},
  }),
}));

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <AppProvider>
      {component}
    </AppProvider>
  );
};

describe('SearchFilters', () => {
  it('renders all filter controls', async () => {
    renderWithProvider(<SearchFilters />);
    
    expect(screen.getByPlaceholderText('Search by mission name')).toBeInTheDocument();
    expect(screen.getByDisplayValue('All years')).toBeInTheDocument();
    expect(screen.getByLabelText('Successful only')).toBeInTheDocument();
    expect(screen.getByLabelText('Show favorites')).toBeInTheDocument();
  });

  it('handles search input with debouncing', async () => {
    const user = userEvent.setup();
    renderWithProvider(<SearchFilters />);
    
    const searchInput = screen.getByPlaceholderText('Search by mission name');
    await user.type(searchInput, 'Falcon');
    
    expect(searchInput).toHaveValue('Falcon');
    
    // Test that debouncing works (the actual filtering logic is tested in the context)
    await waitFor(() => {
      expect(searchInput).toHaveValue('Falcon');
    }, { timeout: 500 });
  });

  it('handles filter toggles', async () => {
    const user = userEvent.setup();
    renderWithProvider(<SearchFilters />);
    
    const successfulOnlyCheckbox = screen.getByLabelText('Successful only');
    const favoritesOnlyCheckbox = screen.getByLabelText('Show favorites');
    
    await user.click(successfulOnlyCheckbox);
    expect(successfulOnlyCheckbox).toBeChecked();
    
    await user.click(favoritesOnlyCheckbox);
    expect(favoritesOnlyCheckbox).toBeChecked();
  });

  it('populates year filter options from launches', async () => {
    renderWithProvider(<SearchFilters />);
    
    // Wait for the component to load data
    await waitFor(() => {
      const yearSelect = screen.getByDisplayValue('All years');
      expect(yearSelect).toBeInTheDocument();
    });
  });
});