import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../services/api';
import { PlusCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: { name: '', lat: '', lng: '' },
    date: '',
    maxParticipants: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        location: { ...formData.location, [field]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const eventData = {
        ...formData,
        location: {
          name: formData.location.name,
          lat: parseFloat(formData.location.lat),
          lng: parseFloat(formData.location.lng),
        },
        maxParticipants: parseInt(formData.maxParticipants),
      };
      await createEvent(eventData);
      setOpen(false);
      navigate('/');
    } catch (err) {
      setError('⚠️ Failed to create event. Try again!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* Floating Action Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-transform transform hover:scale-110 focus:outline-none"
        >
          <PlusCircleIcon className="h-8 w-8" />
        </button>
      )}

      {/* Modal Form */}
      {open && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white/90 backdrop-blur-lg w-full max-w-lg rounded-3xl shadow-2xl border border-gray-200 p-6 relative transform animate-slideUp">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>

            <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
              Create New Event
            </h2>

            {error && <p className="text-red-500 text-center mb-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Title */}
              <div>
                <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="title">
                  Event Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Enter event name"
                  className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="description">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe your event..."
                  className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="location.name">
                  Location Name
                </label>
                <input
                  type="text"
                  id="location.name"
                  name="location.name"
                  value={formData.location.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g., City Center"
                  className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="location.lat">
                    Latitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    id="location.lat"
                    name="location.lat"
                    value={formData.location.lat}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="location.lng">
                    Longitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    id="location.lng"
                    name="location.lng"
                    value={formData.location.lng}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="date">
                  Event Date & Time
                </label>
                <input
                  type="datetime-local"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              {/* Max Participants */}
              <div>
                <label className="block text-gray-600 text-sm font-semibold mb-2" htmlFor="maxParticipants">
                  Max Participants
                </label>
                <input
                  type="number"
                  id="maxParticipants"
                  name="maxParticipants"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="e.g., 100"
                  className="w-full px-4 py-2 bg-white/70 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between gap-4 ">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-1/2 bg-gray-200 text-gray-700 font-semibold py-2 rounded-xl hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-2 rounded-xl hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateEvent;
