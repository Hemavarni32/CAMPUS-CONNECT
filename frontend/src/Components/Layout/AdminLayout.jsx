import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Components/pages/Navbar";
import AdminSidebar from "./Components/home/AdminSidebar";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content */}
      <div className="flex-1">
        <Navbar />
        <div className="pt-20 px-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
