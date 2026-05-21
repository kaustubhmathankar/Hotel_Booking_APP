import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ApiService from "../service/ApiService";

const RoomSearch = ({ handleSearchResult }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [roomType, setRoomType] = useState("");
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
        const types = await ApiService.getRoomTypes();
        setRoomTypes(types);
      } catch (error) {
        console.error("Error fetching room types:", error.message);
      }
    };
    fetchRoomTypes();
  }, []);

  const showError = (message, timeout = 5000) => {
    setError(message);
    setTimeout(() => {
      setError("");
    }, timeout);
  };

  const handleInternalSearch = async () => {
    if (!startDate || !endDate || !roomType) {
      showError("Please select all fields");
      return false;
    }

    try {
      const formattedStartDate = startDate
        ? startDate.toISOString().split("T")[0]
        : null;

      const formattedEndDate = endDate
        ? endDate.toISOString().split("T")[0]
        : null;

      const response =
        await ApiService.getAvailableRoomsByDateAndType(
          formattedStartDate,
          formattedEndDate,
          roomType
        );

      if (response.statusCode === 200) {
        if (response.roomList.length === 0) {
          showError(
            "Room not available for selected date & type."
          );
          return;
        }
        handleSearchResult(response.roomList);
        setError("");
      }
    } catch (error) {
      showError("Unknown error: " + error.response.data.message);
    }
  };

  return (
    <section>

      {/* Search Card */}
      <div className="bg-white p-6 rounded-2xl shadow flex flex-col md:flex-row gap-4 items-center">

        {/* Check-in */}
        <div className="flex flex-col w-full md:w-auto">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Check-in
          </label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            dateFormat="dd/MM/yyyy"
            placeholderText="Select date"
            className="border p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Check-out */}
        <div className="flex flex-col w-full md:w-auto">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Check-out
          </label>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            dateFormat="dd/MM/yyyy"
            placeholderText="Select date"
            className="border p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Room Type */}
        <div className="flex flex-col w-full md:w-auto">
          <label className="text-sm font-medium text-gray-600 mb-1">
            Room Type
          </label>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className="border p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option disabled value="">
              Select Room Type
            </option>
            {roomTypes.map((roomType) => (
              <option key={roomType} value={roomType}>
                {roomType}
              </option>
            ))}
          </select>
        </div>

        {/* Button */}
        <div className="w-full md:w-auto">
          <button
            onClick={handleInternalSearch}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            🔍 Search
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 bg-red-100 text-red-600 p-3 rounded text-center">
          {error}
        </div>
      )}
    </section>
  );
};

export default RoomSearch;