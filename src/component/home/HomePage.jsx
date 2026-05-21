import React, { useState } from "react";
import RoomResult from "../common/RoomResult";
import RoomSearch from "../common/RoomSearch";
import { Link } from "react-router-dom";
import Hotel from "../../assets/hotel.jpg";
import AC from "../../assets/ac.png";
import MiniBar from "../../assets/mini-bar.png";
import Parking from "../../assets/parking.png";
import Wifi from "../../assets/wifi.png";

const HomePage = () => {
  const [roomSearchResults, setRoomSearchResults] = useState([]);

  const handleSearchResult = (results) => {
    setRoomSearchResults(results);
  };

  return (
    <div className="bg-gray-100">

      {/* HERO SECTION */}
      <section className="relative h-[80vh]">

        <img
          src= {Hotel}
          alt="Hotel"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to <span className="text-blue-400">Luxury Crown</span>
          </h1>

          <p className="text-lg md:text-xl mb-6">
            Experience luxury, comfort and unforgettable stays
          </p>

          <Link
            to="/rooms"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Explore Rooms
          </Link>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <div className="max-w-6xl mx-auto -mt-16 relative z-10 px-4">
        <RoomSearch handleSearchResult={handleSearchResult} />
      </div>

      {/* SEARCH RESULTS */}
      {roomSearchResults.length > 0 && (
        <div className="max-w-6xl mx-auto mt-10 px-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Available Rooms
          </h2>
          <RoomResult roomSearchResults={roomSearchResults} />
        </div>
      )}

      {/* VIEW ALL ROOMS */}
      <div className="text-center mt-8">
        <Link
          to="/rooms"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All Rooms →
        </Link>
      </div>

      {/* SERVICES SECTION */}
      <section className="max-w-6xl mx-auto mt-12 px-4">

        <h2 className="text-3xl font-bold text-center mb-8">
          Our Services at <span className="text-blue-600">Luxury Crown</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <img src={AC} alt="" className="mx-auto h-12 mb-4" />
            <h3 className="font-semibold text-lg">Air Conditioning</h3>
            <p className="text-gray-600 text-sm mt-2">
              Enjoy cool and comfortable stay with AC rooms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <img src={MiniBar} alt="" className="mx-auto h-12 mb-4" />
            <h3 className="font-semibold text-lg">Mini Bar</h3>
            <p className="text-gray-600 text-sm mt-2">
              Refresh yourself with our in-room mini bar.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <img src={Parking} alt="" className="mx-auto h-12 mb-4" />
            <h3 className="font-semibold text-lg">Parking</h3>
            <p className="text-gray-600 text-sm mt-2">
              Safe and secure parking for your vehicles.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <img src={Wifi} alt="" className="mx-auto h-12 mb-4" />
            <h3 className="font-semibold text-lg">Free WiFi</h3>
            <p className="text-gray-600 text-sm mt-2">
              Stay connected with high-speed internet.
            </p>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mt-16 bg-blue-600 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Book Your Dream Stay Today
        </h2>
        <p className="mb-6">
          Luxury rooms at affordable prices
        </p>
        <Link
          to="/rooms"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
        >
          Book Now
        </Link>
      </section>

    </div>
  );
};

export default HomePage;