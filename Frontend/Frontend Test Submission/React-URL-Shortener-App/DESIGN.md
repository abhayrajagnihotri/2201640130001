# Design Document

## 1. Architectural & Code Design

The application follows a component-based architecture using React, with a clear separation of concerns:

- **Pages**: Top-level components representing routes (URLShortenerPage, StatisticsPage)
- **Components**: Reusable UI elements (Layout, Header, URLInputForm, RedirectHandler)
- **Utils**: Business logic and helpers (storageManager, urlUtils, logger)
- **Hooks**: Custom React hooks for state management (useLocalStorage)

The app uses React Router for client-side routing, with a BrowserRouter wrapping the Layout component that contains the navigation and page content.

## 2. Data Modeling & Persistence

Data is persisted using browser localStorage with the following structure:

```json
{
  "shortcode": {
    "originalUrl": "https://example.com",
    "clicks": 5,
    "creationDate": "2023-09-08T08:45:56.008Z",
    "expiryDate": "2023-09-09T08:45:56.008Z",
    "clickTimestamps": ["2023-09-08T09:00:00.000Z", ...]
  }
}
```

Each shortcode entry includes:
- Original URL
- Click count
- Creation and expiry timestamps
- Array of click timestamps for detailed analytics

## 3. Technology Selection & Justification

- **React 19**: Latest version for modern React features and performance improvements
- **React Router DOM**: For client-side routing and navigation
- **Material-UI**: Provides consistent, accessible UI components with theming
- **localStorage**: Simple client-side persistence without requiring a backend
- **Custom hooks**: Encapsulate state logic for reusability

This stack enables rapid development of a responsive, user-friendly web application with minimal setup.

## 4. Routing Strategy

The application uses React Router with the following routes:

- `/`: URL shortening page (URLShortenerPage)
- `/statistics`: Statistics and analytics page (StatisticsPage)
- `/:shortcode`: Dynamic route for URL redirection (RedirectHandler)

All routes are wrapped in a Layout component that provides consistent navigation and structure.

## 5. Key Features Implementation

### URL Shortening
- Supports batch processing of up to 5 URLs simultaneously
- Custom shortcode generation or user-provided preferred shortcodes
- URL validation using regex patterns
- Configurable validity periods (default 24 hours)

### Statistics and Analytics
- Comprehensive table view of all shortened URLs
- Click tracking with timestamps
- Expiry date monitoring
- Expandable details for click history

### Redirection
- Automatic redirection based on shortcode
- Click counting and timestamp logging
- Expiry checking with appropriate error handling

## 6. Assumptions

- Application runs in modern browsers with localStorage support
- Users have stable internet connection for initial setup
- Shortcodes are unique and generated randomly when not provided
- Default validity period of 24 hours is sufficient for most use cases
- localStorage has sufficient space for storing URL data
- Application is used for personal/learning purposes, not high-traffic production