import React from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";

const RoomResult = ({ roomSearchResults }) => {
  const navigate = useNavigate();
  const isAdmin = ApiService.isAdmin();

  return (
    <section>

      {roomSearchResults && roomSearchResults.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {roomSearchResults.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              {/* Image */}
              <img
                src={room.roomPhotoUrl}
                alt={room.roomType}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-4">

                <h3 className="text-xl font-semibold text-gray-800">
                  {room.roomType}
                </h3>

                <p className="text-blue-600 font-bold mt-1">
                  ₹{room.roomPrice} / night
                </p>

                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {room.roomDescription}
                </p>

                {/* Button */}
                <div className="mt-4">
                  {isAdmin ? (
                    <button
                      onClick={() => navigate(`/admin/edit-room/${room.id}`)}
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition"
                    >
                      ✏️ Edit Room
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(`/room-details-book/${room.id}`)
                      }
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
                    >
                      View / Book Now
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}

        </div>
      )}

    </section>
  );
};

export default RoomResult;