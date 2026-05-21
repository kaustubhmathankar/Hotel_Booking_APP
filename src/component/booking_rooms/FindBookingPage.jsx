import React, { useState } from "react";
import ApiService from "../service/ApiService";

const FindBookingPage = () => {
  const [confirmationCode, setConfirmationCode] = useState("");
  const [bookingDetails, setBookingDetails] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!confirmationCode.trim()) {
      setError("Please Enter a booking confirmation code");
      setTimeout(() => setError(""), 5000);
      return;
    }

    try {
      const response =
        await ApiService.getBookingByConfirmationCode(confirmationCode);
      setBookingDetails(response.booking);
      setError(null);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        🔍 Find Your Booking
      </h2>

      {/* Search Box */}
      <div className="bg-white p-6 rounded-2xl shadow max-w-xl mx-auto">

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter booking confirmation code..."
            value={confirmationCode}
            onChange={(e) => setConfirmationCode(e.target.value)}
            className="flex-1 border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Search
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mt-4 text-center">
            {error}
          </div>
        )}
      </div>

      {/* Booking Details */}
      {bookingDetails && (
        <div className="mt-8 max-w-4xl mx-auto space-y-6">

          {/* Booking Info */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">📌 Booking Info</h3>
            <p><span className="font-medium">Code:</span> {bookingDetails.bookingConfirmationCode}</p>
            <p><span className="font-medium">Check-in:</span> {bookingDetails.checkInDate}</p>
            <p><span className="font-medium">Check-out:</span> {bookingDetails.checkOutDate}</p>
            <p><span className="font-medium">Adults:</span> {bookingDetails.numOfAdults}</p>
            <p><span className="font-medium">Children:</span> {bookingDetails.numOfChildren}</p>
          </div>

          {/* User Info */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">👤 Booker Details</h3>
            <p><span className="font-medium">Name:</span> {bookingDetails.user.name}</p>
            <p><span className="font-medium">Email:</span> {bookingDetails.user.email}</p>
            <p><span className="font-medium">Phone:</span> {bookingDetails.user.phoneNumber}</p>
          </div>

          {/* Room Info */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">🏨 Room Details</h3>

            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <p><span className="font-medium">Room Type:</span> {bookingDetails.room.roomType}</p>
              </div>

              <img
                src={bookingDetails.room.roomPhotoUrl}
                alt="Room"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default FindBookingPage;