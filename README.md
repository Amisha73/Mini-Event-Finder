# Mini Event Finder

A full-stack web application for discovering, creating, and joining local events. Built with a modern React frontend and a Node.js/Express backend, this app allows users to explore events by location, search, and participate in community activities.

## Features

- **Event Discovery**: Browse a list of events with filtering by search query, location name, or proximity (using latitude, longitude, and radius).
- **Event Details**: View detailed information about each event, including location coordinates, date, and participant count.
- **Create Events**: Add new events with title, description, location, date, and maximum participants.
- **Join Events**: Participate in events directly from the app (with capacity checks).
- **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS and Heroicons.
- **Real-time Updates**: Seamless interaction with a RESTful API backend.

## Tech Stack

### Frontend
- **React**: Component-based UI library for building the user interface.
- **React Router**: Client-side routing for navigation between pages.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Axios**: HTTP client for API requests.
- **Heroicons**: Icon library for UI elements.

### Backend
- **Node.js**: JavaScript runtime for server-side development.
- **Express.js**: Web framework for building RESTful APIs.
- **CORS**: Middleware for handling cross-origin requests.
- **Nanoid**: Library for generating unique event IDs.
- **In-Memory Storage**: Simple array-based storage for events (suitable for demo purposes).

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```
   
   ```

2. **Install backend dependencies**:
   ```
   cd backend
   npm install
   ```

3. **Install frontend dependencies**:
   ```
   cd ../frontend
   npm install
   ```

4. **Start the backend server**:
   ```
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:4000`.

5. **Start the frontend development server**:
   ```
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000` and proxy API requests to the backend.

## Usage

- Open your browser and navigate to `http://localhost:3000`.
- Browse events on the home page with optional filters.
- Click "View Details" on an event card to see more information and join.
- Use the floating "+" button to create a new event.
- The app includes a sample event ("Sunset Hike") for demonstration.

## API Endpoints

The backend provides the following RESTful API endpoints:

- **GET /api/events**: Retrieve a list of events. Supports query parameters:
  - `q`: Search by title or description.
  - `locationName`: Filter by location name.
  - `lat`, `lng`, `radiusKm`: Filter by proximity (haversine distance).
- **GET /api/events/:id**: Get details of a specific event by ID.
- **POST /api/events**: Create a new event. Requires JSON body with `title`, `location` (object with `name`, `lat`, `lng`), `date`, `maxParticipants`, and optional `description`.
- **POST /api/events/:id/join**: Join an event by ID (increments participant count if not full).

Example API request:
```bash
curl -X GET "http://localhost:4000/api/events?q=hike"
```

## Project Structure

```
FullStack Assignment/
├── backend/
│   ├── server.js          # Main Express server file
│   ├── package.json       # Backend dependencies and scripts
│   └── .gitignore         # Git ignore for backend
├── frontend/
│   ├── public/
│   │   ├── index.html     # Main HTML file
│   │   └── robots.txt     # SEO file
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventList.js     # Component for listing events
│   │   │   ├── EventDetail.js   # Component for event details
│   │   │   └── CreateEvent.js   # Component for creating events
│   │   ├── services/
│   │   │   └── api.js           # API service functions
│   │   ├── App.js               # Main React app component
│   │   ├── index.js             # React entry point
│   │   └── App.css              # Additional styles
│   ├── package.json             # Frontend dependencies and scripts
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── .gitignore               # Git ignore for frontend
└── README.md                    # This file
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature-name`.
3. Make your changes and commit: `git commit -m 'Add feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Open a pull request.

## License

This project is licensed under the ISC License. See the backend `package.json` for details.

## Acknowledgments

- Built as a demonstration of full-stack development with React and Node.js.
- Icons provided by Heroicons.
- Styling inspired by modern web design trends.
