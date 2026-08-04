import React from "react";
import { FaHome, FaClipboardList, FaUser, FaPlus } from "react-icons/fa";

const Sidebar = ({ setPage, user }) => {
  const studentMenu = [
    { name: "Home", icon: <FaHome />, page: "home" },
    { name: "My Issues", icon: <FaClipboardList />, page: "myIssues" },
    { name: "Report Issue", icon: <FaPlus />, page: "reportIssue" },
    { name: "Profile", icon: <FaUser />, page: "profile" },
  ];

  const staffMenu = [
    { name: "Home", icon: <FaHome />, page: "home" },
    { name: "Pending Issues", icon: <FaClipboardList />, page: "pendingTasks" },
    { name: "Profile", icon: <FaUser />, page: "profile" },
  ];

  const menuItems = user.role === "student" ? studentMenu : staffMenu;

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <nav className="flex-1 p-2">
        {menuItems.map((item) => (
          <button
            key={item.page}
            onClick={() => setPage(item.page)}
            className="flex items-center gap-2 w-full p-2 my-1 text-gray-700 hover:bg-blue-200 hover:text-blue-900 rounded transition"
          >
            {item.icon} <span>{item.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;