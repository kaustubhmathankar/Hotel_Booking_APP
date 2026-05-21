import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

const EditBookingPage = () => {
  const navigate = useNavigate();
  const { bookingCode } = useParams();

  const [bookingDetails, setBookingDetails] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccessMessage] = useState(null);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        const response =
          await ApiService.getBookingByConfirmationCode(bookingCode);
        setBookingDetails(response.booking);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchBookingDetails();
  }, [bookingCode]);

  const acheiveBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to Acheive this booking?")) {
      return;
    }

    try {
      const response = await ApiService.cancelBooking(bookingId);
      if (response.statusCode === 200) {
        setSuccessMessage("The booking was successfully achieved");

        setTimeout(() => {
          setSuccessMessage("");
          navigate("/admin/manage-bookings");
        }, 3000);
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        📄 Booking Details
      </h2>

      {/* Alerts */}
      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-100 text-green-600 p-3 rounded mb-4 text-center">
          {success}
        </div>
      )}

      {bookingDetails && (
        <div className="grid md:grid-cols-2 gap-6">

          {/* Booking Info */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">📌 Booking Info</h3>
            <p><span className="font-medium">Code:</span> {bookingDetails.bookingConfirmationCode}</p>
            <p><span className="font-medium">Check-in:</span> {bookingDetails.checkInDate}</p>
            <p><span className="font-medium">Check-out:</span> {bookingDetails.checkOutDate}</p>
            <p><span className="font-medium">Adults:</span> {bookingDetails.numOfAdults}</p>
            <p><span className="font-medium">Children:</span> {bookingDetails.numOfChildren}</p>
            <p><span className="font-medium">Guest Email:</span> {bookingDetails.guestEmail}</p>
          </div>

          {/* Booker Info */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">👤 Booker Details</h3>
            <p><span className="font-medium">Name:</span> {bookingDetails.user.name}</p>
            <p><span className="font-medium">Email:</span> {bookingDetails.user.email}</p>
            <p><span className="font-medium">Phone:</span> {bookingDetails.user.phoneNumber}</p>
          </div>

          {/* Room Info */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold mb-4">🏨 Room Details</h3>

            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <p><span className="font-medium">Type:</span> {bookingDetails.room.roomType}</p>
                <p><span className="font-medium">Price:</span> ₹{bookingDetails.room.roomPrice}</p>
                <p><span className="font-medium">Description:</span> {bookingDetails.room.roomDescription}</p>
              </div>

              <img
                src={bookingDetails.room.roomPhotoUrl}
                alt="Room"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="md:col-span-2 flex justify-end">
            <button
              onClick={() => acheiveBooking(bookingDetails.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-300"
            >
              Acheive Booking
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default EditBookingPage;