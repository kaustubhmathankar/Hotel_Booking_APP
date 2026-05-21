import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";
import DatePicker from "react-datepicker";

const RoomDetailsPage = () => {
  const navigate = useNavigate();
  const { roomId } = useParams();

  const [roomDetails, setRoomDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numAdults, setNumAdults] = useState(1);
  const [numChildren, setNumChildren] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalGuests, setTotalGuests] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [userId, setUserId] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await ApiService.getRoomById(roomId);
        setRoomDetails(response.room);

        const userProfile = await ApiService.getUserProfile();
        setUserId(userProfile.user.id);
      } catch (error) {
        setError(error.response?.data?.message || error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [roomId]);

  const handleConfirmBooking = async () => {
    if (!checkInDate || !checkOutDate) {
      setErrorMessage("Please select check-in and check-out dates.");
      setTimeout(() => setErrorMessage(""), 5000);
      return;
    }

    if (
      isNaN(numAdults) ||
      numAdults < 1 ||
      isNaN(numChildren) ||
      numChildren < 0
    ) {
      setErrorMessage("Please enter valid numbers.");
      setTimeout(() => setErrorMessage(""), 5000);
      return;
    }

    const oneDay = 24 * 60 * 60 * 1000;
    const startDate = new Date(checkInDate);
    const endDate = new Date(checkOutDate);
    const totalDays =
      Math.round(Math.abs((endDate - startDate) / oneDay)) + 1;

    const totalGuests = numAdults + numChildren;
    const totalPrice = roomDetails.roomPrice * totalDays;

    setTotalPrice(totalPrice);
    setTotalGuests(totalGuests);
  };

  const acceptBooking = async () => {
    try {
      const startDate = new Date(checkInDate);
      const endDate = new Date(checkOutDate);

      const formattedCheckInDate = new Date(
        startDate.getTime() - startDate.getTimezoneOffset() * 60000
      )
        .toISOString()
        .split("T")[0];

      const formattedCheckOutDate = new Date(
        endDate.getTime() - endDate.getTimezoneOffset() * 60000
      )
        .toISOString()
        .split("T")[0];

      const booking = {
        checkInDate: formattedCheckInDate,
        checkOutDate: formattedCheckOutDate,
        numOfAdults: numAdults,
        numOfChildren: numChildren,
      };

      const response = await ApiService.bookRoom(roomId, userId, booking);

      if (response.statusCode === 200) {
        setConfirmationCode(response.bookingConfirmationCode);
        setShowMessage(true);

        setTimeout(() => {
          setShowMessage(false);
          navigate("/rooms");
        }, 10000);
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message);
      setTimeout(() => setErrorMessage(""), 5000);
    }
  };

  if (isLoading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  if (!roomDetails) {
    return <p className="text-center mt-10">Room not found.</p>;
  }

  const { roomType, roomPrice, roomPhotoUrl, description, bookings } =
    roomDetails;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Success */}
      {showMessage && (
        <div className="bg-green-100 text-green-700 p-4 rounded mb-4 text-center">
          Booking successful! Code: <b>{confirmationCode}</b>
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
          {errorMessage}
        </div>
      )}

      {/* Main Card */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-6">

        {/* Image */}
        <img
          src={roomPhotoUrl}
          alt={roomType}
          className="w-full h-72 object-cover rounded-xl"
        />

        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold mb-2">{roomType}</h2>
          <p className="text-blue-600 font-semibold text-lg mb-2">
            ₹{roomPrice} / night
          </p>
          <p className="text-gray-600">{description}</p>

          {/* Buttons */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setShowDatePicker(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Book Now
            </button>
            <button
              onClick={() => setShowDatePicker(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded-lg"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Existing Bookings */}
      {bookings && bookings.length > 0 && (
        <div className="max-w-5xl mx-auto mt-6 bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-3">Existing Bookings</h3>
          {bookings.map((booking, index) => (
            <p key={booking.id} className="text-sm">
              Booking {index + 1}: {booking.checkInDate} →{" "}
              {booking.checkOutDate}
            </p>
          ))}
        </div>
      )}

      {/* Booking Section */}
      {showDatePicker && (
        <div className="max-w-5xl mx-auto mt-6 bg-white p-6 rounded-xl shadow space-y-4">

          <div className="flex gap-4 flex-wrap">
            <DatePicker
              selected={checkInDate}
              onChange={(date) => setCheckInDate(date)}
              placeholderText="Check-in Date"
              className="border p-2 rounded"
            />

            <DatePicker
              selected={checkOutDate}
              onChange={(date) => setCheckOutDate(date)}
              minDate={checkInDate}
              placeholderText="Check-out Date"
              className="border p-2 rounded"
            />
          </div>

          <div className="flex gap-4">
            <input
              type="number"
              min="1"
              value={numAdults}
              onChange={(e) => setNumAdults(parseInt(e.target.value))}
              className="border p-2 rounded"
              placeholder="Adults"
            />
            <input
              type="number"
              min="0"
              value={numChildren}
              onChange={(e) => setNumChildren(parseInt(e.target.value))}
              className="border p-2 rounded"
              placeholder="Children"
            />
          </div>

          <button
            onClick={handleConfirmBooking}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Confirm Booking
          </button>
        </div>
      )}

      {/* Total */}
      {totalPrice > 0 && (
        <div className="max-w-5xl mx-auto mt-6 bg-white p-6 rounded-xl shadow text-center">
          <p className="text-lg font-semibold">Total Price: ₹{totalPrice}</p>
          <p>Total Guests: {totalGuests}</p>

          <button
            onClick={acceptBooking}
            className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Accept Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default RoomDetailsPage;