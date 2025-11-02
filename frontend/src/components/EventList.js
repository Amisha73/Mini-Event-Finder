import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/api';
import CreateEvent from './CreateEvent';
import { MagnifyingGlassIcon, MapPinIcon } from '@heroicons/react/24/outline';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    q: '',
    locationName: '',
    lat: '',
    lng: '',
    radiusKm: ''
  });

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.q) params.q = filters.q;
      if (filters.locationName) params.locationName = filters.locationName;
      if (filters.lat && filters.lng && filters.radiusKm) {
        params.lat = filters.lat;
        params.lng = filters.lng;
        params.radiusKm = filters.radiusKm;
      }
      const data = await getEvents(params);
      setEvents(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('⚠️ Failed to fetch events. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value
    });
  };

  return (
    <div className=" bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4 sm:px-8 relative">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center mb-8">
        <h2 className="text-4xl font-extrabold text-indigo-600 mb-4 sm:mb-0 text-center sm:text-left">
          Explore Events
        </h2>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto bg-white/70 backdrop-blur-md shadow-md rounded-2xl p-6 border border-gray-200 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="q"
              placeholder="Search by title or description..."
              value={filters.q}
              onChange={handleFilterChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div className="relative">
            <MapPinIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="locationName"
              placeholder="Filter by location name..."
              value={filters.locationName}
              onChange={handleFilterChange}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Event Cards */}
      <div className="max-w-6xl mx-auto">
        {loading && (
          <div className="text-center text-indigo-600 text-lg font-medium">Loading events...</div>
        )}
        {error && (
          <div className="text-center text-red-500 font-medium">{error}</div>
        )}
        {!loading && !error && events.length === 0 && (
          <p className="text-center text-gray-500 text-lg mt-10">No events found.</p>
        )}
        {!loading && !error && events.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
              >
                <h3 className="text-2xl font-semibold text-indigo-700 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 mb-3 line-clamp-3">{event.description}</p>

                <p className="text-sm text-gray-500 mb-1">
                  <strong>📍 Location:</strong> {event.location.name}
                </p>
                <p className="text-sm text-gray-500 mb-1">
                  <strong>🗓️ Date:</strong> {new Date(event.date).toLocaleString()}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  <strong>👥 Participants:</strong> {event.currentParticipants}/{event.maxParticipants}
                </p>

                <Link
                  to={`/event/${event.id}`}
                  className="inline-block w-full text-center bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-2 rounded-xl hover:opacity-90 transition"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
