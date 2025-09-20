# GitHub Issue Tracker

A React application that allows users to view open issues for any public GitHub repository.

## Features

- **Repository Search**: Enter any public GitHub repository in the format `owner/repo` to view its issues
- **Issue Display**: View issue details including title, number, author, labels, and creation date
- **Advanced Filtering**: 
  - Filter by issue status (open, closed, or all)
  - Filter by label (client-side search)
- **Performance Optimized**: Uses React.memo for IssueCard components to prevent unnecessary re-renders
- **Responsive Design**: Works on both desktop and mobile devices

## Technology Stack

- **React 19** with Vite
- **React Router** for client-side routing
- **Axios** for API calls
- **useReducer** for complex state management
- **React.memo** for performance optimization

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. On the homepage, enter a GitHub repository name in the format `owner/repo` (e.g., `facebook/react`)
2. Click "View Issues" to navigate to the issues page
3. Use the filter controls to:
   - Change issue status (open/closed/all) - this fetches new data from the API
   - Search by label - this filters the current issues client-side
4. Click on any issue title to open it in GitHub
5. Use the "Back to Search" button to return to the homepage

## API

The application uses the GitHub REST API:
- Endpoint: `https://api.github.com/repos/OWNER/REPO/issues`
- Supports filtering by state: `?state=open`, `?state=closed`, or `?state=all`

## Project Structure

```
src/
├── components/
│   ├── Homepage.jsx          # Repository search form
│   ├── IssuesPage.jsx        # Main issues dashboard
│   ├── IssueCard.jsx         # Individual issue display (with React.memo)
│   └── FilterControls.jsx    # Filter controls with useReducer
├── App.jsx                   # Main app with routing
├── App.css                   # Styling
└── main.jsx                  # Entry point
```

## Key React Concepts Demonstrated

- **Component Architecture**: Modular, reusable components
- **Client-side Routing**: React Router with dynamic routes
- **Data Fetching**: useEffect with Axios
- **State Management**: useState and useReducer hooks
- **Performance Optimization**: React.memo for preventing unnecessary re-renders
- **Props and Event Handling**: Component communication
- **Error Handling**: Loading and error states