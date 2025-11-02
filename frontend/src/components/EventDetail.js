import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventById, joinEvent } from '../services/api';
import { MapPinIcon, CalendarDaysIcon, UsersIcon } from '@heroicons/react/24/outline';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const data = await getEventById(id);
      setEvent(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('⚠️ Failed to fetch event details.');
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    try {
      setJoining(true);
      const updatedEvent = await joinEvent(id);
      setEvent(updatedEvent);
    } catch (err) {
      console.error(err);
      setError('⚠️ Failed to join event.');
    } finally {
      setJoining(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-indigo-600 text-lg font-semibold">
        Loading event details...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 font-medium">
        {error}
      </div>
    );
  if (!event)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Event not found.
      </div>
    );

  const isFull = event.currentParticipants >= event.maxParticipants;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl border border-gray-200 p-8 relative overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-100/50 to-purple-100/50 pointer-events-none rounded-3xl"></div>

        {/* Back Button */}
        <div className="relative mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition"
          >
            ← Back to Events
          </Link>
        </div>

        {/* Title & Description */}
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold text-indigo-700 mb-3 leading-tight">
            {event.title}
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Event Details Section */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 text-gray-600">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <MapPinIcon className="h-5 w-5 text-indigo-500" />
              <span>
                <strong>Location:</strong> {event.location.name}
              </span>
            </div>
            <p className="text-sm ml-7">
              <strong>Coordinates:</strong> {event.location.lat}, {event.location.lng}
            </p>
            <div className="flex items-center space-x-2">
              <CalendarDaysIcon className="h-5 w-5 text-indigo-500" />
              <span>
                <strong>Date:</strong>{' '}
                {new Date(event.date).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <UsersIcon className="h-5 w-5 text-indigo-500" />
              <span>
                <strong>Max Participants:</strong> {event.maxParticipants}
              </span>
            </div>
            <div className="flex items-center space-x-2 ml-1">
              <UsersIcon className="h-5 w-5 text-purple-500" />
              <span>
                <strong>Joined:</strong> {event.currentParticipants}
              </span>
            </div>
          </div>
        </div>

        {/* Join Button */}
        <div className="relative z-10 flex justify-center">
          <button
            onClick={handleJoin}
            disabled={isFull || joining}
            className={`px-6 py-3 w-full sm:w-auto text-lg font-semibold rounded-2xl transition-all duration-300 ${
              isFull
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:opacity-90 hover:scale-[1.02]'
            } disabled:opacity-50`}
          >
            {joining ? 'Joining...' : isFull ? 'Event Full' : 'Join Event'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
