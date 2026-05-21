import React, { useState, useEffect } from "react";
import ApiService from "../service/ApiService";
import Pagination from "../common/Pagination";
import RoomResult from "../common/RoomResult";
import RoomSearch from "../common/RoomSearch";

const AllRoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [roomsPerPage] = useState(5);

  const handleSearchResult = (results) => {
    setRooms(results);
    setFilteredRooms(results);
  };

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await ApiService.getAllRooms();
        const allRooms = response.roomList;
        setRooms(allRooms);
        setFilteredRooms(allRooms);
      } catch (error) {
        console.error("Error fetching rooms:", error.message);
      }
    };

    const fetchRoomTypes = async () => {
      try {
        const types = await ApiService.getRoomTypes();
        setRoomTypes(types);
      } catch (error) {
        console.error("Error fetching room types:", error.message);
      }
    };

    fetchRooms();
    fetchRoomTypes();
  }, []);

  const handleRoomTypeChange = (e) => {
    setSelectedRoomType(e.target.value);
    filterRooms(e.target.value);
  };

  const filterRooms = (type) => {
    if (type === "") {
      setFilteredRooms(rooms);
    } else {
      const filtered = rooms.filter((room) => room.roomType === type);
      setFilteredRooms(filtered);
    }
    setCurrentPage(1);
  };

  const indexOfLastRoom = currentPage * roomsPerPage;
  const indexOfFirstRoom = indexOfLastRoom - roomsPerPage;
  const currentRooms = filteredRooms.slice(
    indexOfFirstRoom,
    indexOfLastRoom
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        🏨 Explore Rooms
      </h2>

      {/* Filters + Search */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 space-y-4">

        {/* Filter */}
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <label className="font-semibold text-gray-700">
            Filter by Room Type:
          </label>

          <select
            value={selectedRoomType}
            onChange={handleRoomTypeChange}
            className="border p-2 rounded w-full md:w-60 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All</option>
            {roomTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Search Component */}
        <RoomSearch handleSearchResult={handleSearchResult} />
      </div>

      {/* Room Results */}
      <div className="bg-white p-4 rounded-xl shadow">
        <RoomResult roomSearchResults={currentRooms} />
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <Pagination
          roomsPerPage={roomsPerPage}
          totalRooms={filteredRooms.length}
          currentPage={currentPage}
          paginate={paginate}
        />
      </div>

    </div>
  );
};

export default AllRoomsPage;