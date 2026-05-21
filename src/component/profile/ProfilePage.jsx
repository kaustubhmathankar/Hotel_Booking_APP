import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await ApiService.getUserProfile();
        const userPlusBookings = await ApiService.getUserBookings(
          response.user.id
        );
        setUser(userPlusBookings.user);
      } catch (error) {
        setError(error.response?.data?.message || error.message);
      }
    };

    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    ApiService.logout();
    navigate("/home");
  };

  const handleEditProfile = () => {
    navigate("/edit-profile");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      {user && (
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          👋 Welcome, {user.name}
        </h2>
      )}

      {/* Actions */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={handleEditProfile}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          Edit Profile
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          Logout
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
          {error}
        </div>
      )}

      {/* Profile Details */}
      {user && (
        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <h3 className="text-xl font-semibold mb-4">
            📌 Profile Details
          </h3>

          <p><span className="font-medium">Email:</span> {user.email}</p>
          <p><span className="font-medium">Phone:</span> {user.phoneNumber}</p>
        </div>
      )}

      {/* Booking History */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-xl font-semibold mb-4">
          📅 My Booking History
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {user && user.bookings.length > 0 ? (
            user.bookings.map((booking) => (
              <div
                key={booking.id}
                className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <p className="text-blue-600 font-semibold mb-2">
                  {booking.bookingConfirmationCode}
                </p>

                <p className="text-sm">
                  <span className="font-medium">Check-in:</span>{" "}
                  {booking.checkInDate}
                </p>

                <p className="text-sm">
                  <span className="font-medium">Check-out:</span>{" "}
                  {booking.checkOutDate}
                </p>

                <p className="text-sm">
                  <span className="font-medium">Guests:</span>{" "}
                  {booking.totalNumOfGuest}
                </p>

                <p className="text-sm">
                  <span className="font-medium">Room:</span>{" "}
                  {booking.room.roomType}
                </p>

                <img
                  src={booking.room.roomPhotoUrl}
                  alt="Room"
                  className="w-full h-32 object-cover rounded-lg mt-3"
                />
              </div>
            ))
          ) : (
            <p className="text-gray-500">No bookings found.</p>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;