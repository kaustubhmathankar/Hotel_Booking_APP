import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";
import Pagination from "../common/Pagination";

const ManageBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [bookingsPerPage] = useState(6);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await ApiService.getAllBookings();
        const allBookings = response.bookingList;
        setBookings(allBookings);
        setFilteredBookings(allBookings);
      } catch (error) {
        console.error("Error fetching bookings:", error.message);
      }
    };

    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings(searchTerm);
  }, [searchTerm, bookings]);

  const filterBookings = (term) => {
    if (term === "") {
      setFilteredBookings(bookings);
    } else {
      const filtered = bookings.filter(
        (booking) =>
          booking.bookingConfirmationCode &&
          booking.bookingConfirmationCode
            .toLowerCase()
            .includes(term.toLowerCase())
      );
      setFilteredBookings(filtered);
    }
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const indexOfLastBooking = currentPage * bookingsPerPage;
  const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
  const currentBookings = filteredBookings.slice(
    indexOfFirstBooking,
    indexOfLastBooking
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        📅 Manage Bookings
      </h2>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row md:items-center gap-3">
        <label className="font-semibold text-gray-700">
          Filter by Booking Code:
        </label>

        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Enter booking code..."
          className="border p-2 rounded w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Booking Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {currentBookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
          >
            <p className="text-sm text-gray-500 mb-1">Booking Code</p>
            <p className="font-semibold text-lg mb-2 text-blue-600">
              {booking.bookingConfirmationCode}
            </p>

            <div className="text-sm text-gray-700 space-y-1">
              <p><span className="font-medium">Check-in:</span> {booking.checkInDate}</p>
              <p><span className="font-medium">Check-out:</span> {booking.checkOutDate}</p>
              <p><span className="font-medium">Guests:</span> {booking.totalNumOfGuest}</p>
            </div>

            <button
              onClick={() =>
                navigate(`/admin/edit-booking/${booking.bookingConfirmationCode}`)
              }
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Manage Booking
            </button>
          </div>
        ))}

      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <Pagination
          roomsPerPage={bookingsPerPage}
          totalRooms={filteredBookings.length}
          currentPage={currentPage}
          paginate={paginate}
        />
      </div>

    </div>
  );
};

export default ManageBookingsPage;