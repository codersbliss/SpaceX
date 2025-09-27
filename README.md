# SpaceX Mission Explorer

A modern React application for exploring SpaceX launches using the official SpaceX API. Built with TypeScript, Tailwind CSS, and comprehensive testing.

![SpaceX Mission Explorer](https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&h=400&fit=crop&crop=entropy&auto=format)

## 🚀 Features

### Core Functionality
- **Browse Launches**: View all SpaceX launches with mission details, dates, rocket information, and success status
- **Smart Search**: Debounced search by mission name for optimal performance
- **Advanced Filtering**: Filter by launch year and toggle to show only successful launches
- **Favorites System**: Mark missions as favorites with localStorage persistence
- **Detailed Mission View**: Modal with comprehensive mission information, patch images, and external links
- **Dark/Light Mode**: Toggle between themes with system preference detection and persistence
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing

### User Experience
- **Loading States**: Skeleton loading animations while fetching data
- **Error Handling**: Graceful error messages with retry functionality
- **Empty States**: Helpful messages when no results match filters
- **Accessibility**: Full keyboard navigation and screen reader support
- **Performance**: Debounced search and memoized filtering for smooth interactions
- **Theme Persistence**: Remembers user's theme preference across sessions

## 🛠 Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Context API** for state management
- **Lucide React** for icons
- **Vitest** and **React Testing Library** for testing
- **SpaceX API v4** for real-time launch data

## 🏗 Architecture

### Component Structure
```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # App header with branding
│   ├── SearchFilters.tsx # Search and filter controls
│   ├── MissionCard.tsx  # Individual mission card
│   ├── MissionGrid.tsx  # Grid layout for missions
│   ├── MissionModal.tsx # Detailed mission view
│   ├── LoadingSpinner.tsx # Loading states
│   └── ErrorMessage.tsx # Error handling
├── contexts/            # Global state management
│   └── AppContext.tsx   # Main app state and actions
│   └── ThemeContext.tsx # Theme management and persistence
├── hooks/               # Custom React hooks
│   └── useDebounce.ts   # Debounced value hook
├── utils/               # Utility functions
│   ├── api.ts          # SpaceX API integration
│   └── storage.ts      # localStorage helpers
├── types/               # TypeScript definitions
│   └── spacex.ts       # API response types
└── __tests__/          # Test files
    ├── MissionCard.test.tsx
    ├── SearchFilters.test.tsx
    ├── ThemeContext.test.tsx
    └── favorites.test.tsx
```

### Key Design Decisions

1. **Context API over Redux**: For this scale, Context provides sufficient state management without additional complexity
2. **Debounced Search**: 300ms debounce prevents excessive filtering during typing
3. **Component Composition**: Each component has a single responsibility for maintainability
4. **TypeScript Integration**: Full type safety from API responses to component props
5. **Accessibility First**: Semantic HTML, ARIA labels, and keyboard navigation
6. **Theme System**: Comprehensive dark/light mode with Tailwind CSS class strategy

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/spacex-mission-explorer.git
cd spacex-mission-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript checker

## 🧪 Testing

The project includes comprehensive tests covering:

- **Component rendering** and user interactions
- **Search and filtering** functionality
- **Favorites system** and localStorage persistence
- **Error handling** and edge cases

Run tests with:
```bash
npm run test
```

### Test Coverage
- MissionCard component rendering and interactions
- SearchFilters debouncing and state updates  
- Favorites toggle and persistence
- Theme switching and localStorage persistence
- API integration and error handling

## 🌐 API Integration

The app uses the [SpaceX API v4](https://github.com/r-spacex/SpaceX-API) endpoints:

- `/launches` - All launch data
- `/rockets` - Rocket specifications

Data is fetched on app initialization and combined to provide complete launch information with rocket details.

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 768px (single column)
- **Tablet**: 768px - 1024px (two columns)
- **Desktop**: > 1024px (three columns)

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management in modals
- Screen reader friendly content
- High contrast color schemes

## 🎨 Design System

### Colors
#### Light Mode
- **Primary**: Blue (#2563EB)
- **Success**: Green (#059669)  
- **Warning**: Yellow (#D97706)
- **Error**: Red (#DC2626)
- **Neutral**: Gray scale

#### Dark Mode
- **Background**: Gray-900 (#111827)
- **Surface**: Gray-800 (#1F2937)
- **Text**: White/Gray-100
- **Borders**: Gray-700 (#374151)

### Typography
- **Headings**: 120% line height
- **Body**: 150% line height
- **Font weights**: Regular (400), Medium (500), Bold (700)

### Spacing
- Consistent 8px spacing system
- Responsive padding and margins

## 🔮 Future Enhancements

### Potential Improvements
- [ ] Virtual scrolling for large datasets
- [x] Dark mode toggle
- [ ] Advanced search with multiple criteria
- [ ] Launch timeline visualization
- [ ] Export functionality
- [ ] Real-time launch updates
- [ ] Performance analytics
- [ ] PWA capabilities

### Known Limitations
- No offline functionality (requires internet for API calls)
- Limited to SpaceX launches only
- No user authentication or cloud sync for favorites
- Static mission patch images (dependent on API availability)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Maintain accessibility standards
- Use semantic commit messages
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- SpaceX for providing the excellent public API
- The React and open source community
- Tailwind CSS for the utility-first framework
- Lucide for the beautiful icons

---

Built with ❤️ for space enthusiasts and React developers everywhere.