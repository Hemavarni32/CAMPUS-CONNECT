import React from "react";
import { FaHome, FaClipboardList, FaUser } from "react-icons/fa";

const StaffSideBar = ({ setPage, complaints, currentUser }) => {
  const pendingCount =
    complaints?.filter(
      (c) => c.status === "Pending" && c.department === currentUser?.department
    ).length || 0;

  return (
    <aside className="w-64 bg-blue-50 text-blue-800 shadow-md flex flex-col h-screen">

      {/* Menu */}
      <nav className="flex flex-col gap-2 p-2">
        <button
          onClick={() => setPage("home")}
          className="flex items-center justify-between w-full p-2 rounded hover:bg-blue-200 hover:text-blue-900 transition"
        >
          <div className="flex items-center gap-2">
            <FaHome />
            <span>Home</span>
          </div>
        </button>

        <button
          onClick={() => setPage("pendingTasks")}
          className="flex items-center justify-between w-full p-2 rounded hover:bg-blue-200 hover:text-blue-900 transition"
        >
          <div className="flex items-center gap-2">
            <FaClipboardList />
            <span>Pending Tasks</span>
          </div>
          {pendingCount > 0 && (
            <span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              {pendingCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setPage("profile")}
          className="flex items-center justify-between w-full p-2 rounded hover:bg-blue-200 hover:text-blue-900 transition"
        >
          <div className="flex items-center gap-2">
            <FaUser />
            <span>Profile</span>
          </div>
        </button>
      </nav>
    </aside>
  );
};

export default StaffSideBar;