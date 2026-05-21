import React from "react";

const Pagination = ({
  roomsPerPage,
  totalRooms,
  currentPage,
  paginate,
}) => {
  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalRooms / roomsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center mt-6">

      <ul className="flex gap-2 flex-wrap">

        {pageNumbers.map((number) => (
          <li key={number}>
            <button
              onClick={() => paginate(number)}
              className={`px-4 py-2 rounded-lg font-medium transition 
                ${
                  currentPage === number
                    ? "bg-blue-600 text-white shadow"
                    : "bg-white text-gray-700 border hover:bg-blue-100"
                }`}
            >
              {number}
            </button>
          </li>
        ))}

      </ul>
    </div>
  );
};

export default Pagination;