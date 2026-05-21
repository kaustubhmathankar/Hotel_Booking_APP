import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

const AdminPage = () => {
  const [adminName, setAdminName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminName = async () => {
      try {
        const response = await ApiService.getUserProfile();
        setAdminName(response.user.name);
      } catch (error) {
        console.error("Error fetching admin details:", error.message);
      }
    };

    fetchAdminName();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Welcome Section */}
      <div className="bg-white shadow-lg rounded-2xl p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          👋 Welcome, <span className="text-blue-600">{adminName}</span>
        </h1>
        <p className="text-gray-500 mt-2">
          Manage your hotel system efficiently from here.
        </p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Manage Rooms */}
        <div
          onClick={() => navigate("/admin/manage-rooms")}
          className="cursor-pointer bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
        >
          <h2 className="text-2xl font-semibold">🏨 Manage Rooms</h2>
          <p className="mt-2 text-sm">
            Add, edit, or remove hotel rooms easily.
          </p>
        </div>

        {/* Manage Bookings */}
        <div
          onClick={() => navigate("/admin/manage-bookings")}
          className="cursor-pointer bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
        >
          <h2 className="text-2xl font-semibold">📅 Manage Bookings</h2>
          <p className="mt-2 text-sm">
            View and manage all customer bookings.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AdminPage;