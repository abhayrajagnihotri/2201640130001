# React URL Shortener App

A React-based URL shortener application that allows users to shorten long URLs and track their usage statistics.

## Features

- Shorten long URLs into compact links
- View statistics for shortened URLs (click counts, creation date)
- Responsive design for mobile and desktop
- Local storage for persistence
- Clean and intuitive user interface

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or extract the project files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

To start the development server:

```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000).

### Building for Production

To build the app for production:

```bash
npm run build
```

This will create a `build` folder with the optimized production build.

## Usage

1. Enter a long URL in the input field on the main page
2. Click "Shorten URL" to generate a shortened link
3. Copy the shortened URL and share it
4. Visit the Statistics page to view usage data for your shortened URLs

## Project Structure

- `src/components/` - React components
- `src/pages/` - Page components
- `src/utils/` - Utility functions including URL processing and storage
- `src/hooks/` - Custom React hooks
- `public/` - Static assets

## Technologies Used

- React 18
- React Router for navigation
- Local Storage for data persistence
- CSS for styling

## Contributing

This is a submission project for evaluation purposes.
