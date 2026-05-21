import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

const EditProfilePage = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await ApiService.getUserProfile();
        setUser(response.user);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchUserProfile();
  }, []);

  const handleDeleteProfile = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) {
      return;
    }

    try {
      await ApiService.deleteUser(user.id);
      navigate("/signup");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      {/* Card */}
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          👤 My Profile
        </h2>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {/* Profile Info */}
        {user && (
          <div className="space-y-4">

            <div className="border p-3 rounded-lg">
              <p className="text-gray-500 text-sm">Name</p>
              <p className="font-semibold text-gray-800">{user.name}</p>
            </div>

            <div className="border p-3 rounded-lg">
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-semibold text-gray-800">{user.email}</p>
            </div>

            <div className="border p-3 rounded-lg">
              <p className="text-gray-500 text-sm">Phone Number</p>
              <p className="font-semibold text-gray-800">{user.phoneNumber}</p>
            </div>

            {/* Delete Button */}
            <button
              onClick={handleDeleteProfile}
              className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition"
            >
              Delete Profile
            </button>

          </div>
        )}
      </div>
    </div>
  );
};

export default EditProfilePage;