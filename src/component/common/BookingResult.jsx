import React from "react";
import { Link } from "react-router-dom";

const BookingResult = ({ bookingSearchResults }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3  gap-6">

      {bookingSearchResults.map((booking) => (
        <div
          key={booking.id}
          className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition "
        >
          <p className="text-sm text-gray-500 mb-1">Booking ID</p>
          <p className="font-semibold text-lg text-blue-600 mb-2">
            {booking.id}
          </p>

          <div className="text-sm text-gray-700 space-y-1">
            <p><span className="font-medium">Room ID:</span> {booking.roomId}</p>
            <p><span className="font-medium">User ID:</span> {booking.userId}</p>
            <p><span className="font-medium">Start:</span> {booking.startDate}</p>
            <p><span className="font-medium">End:</span> {booking.endDate}</p>

            <p>
              <span className="font-medium">Status:</span>{" "}
              <span className="text-green-600 font-semibold">
                {booking.status}
              </span>
            </p>
          </div>

          <Link
            to={`/admin/edit-booking/${booking.id}`}
            className="block mt-4 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Edit Booking
          </Link>
        </div>
      ))}

    </div>
  );
};

export default BookingResult;