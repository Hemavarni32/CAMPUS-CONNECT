// // import React from "react";
// // import { Link, useLocation } from "react-router-dom";
// // import { FaHome, FaUsers, FaExclamationCircle } from "react-icons/fa";

// // const AdminSidebar = () => {
// //   const location = useLocation();

// //   const links = [
// //     { name: "Home", path: "/admin", icon: <FaHome /> },
// //     { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
// //     { name: "Manage Complaints", path: "/admin/complaints", icon: <FaExclamationCircle /> },
// //   ];

// //   return (
// //     <div className="w-64 bg-gray-800 text-white h-screen flex flex-col">
// //       <div className="text-2xl font-bold p-6 border-b border-gray-700">
// //         Admin Panel
// //       </div>
// //       <nav className="flex-1 flex flex-col p-4 gap-2">
// //         {links.map((link) => (
// //           <Link
// //             key={link.name}
// //             to={link.path}
// //             className={`flex items-center gap-3 px-4 py-2 rounded hover:bg-gray-700 transition ${
// //               location.pathname === link.path ? "bg-gray-700" : ""
// //             }`}
// //           >
// //             {link.icon}
// //             <span>{link.name}</span>
// //           </Link>
// //         ))}
// //       </nav>
// //     </div>
// //   );
// // };

// // export default AdminSidebar;

// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import { FaHome, FaUsers, FaExclamationCircle } from "react-icons/fa";

// const AdminSidebar = () => {
//   const location = useLocation();

//   const links = [
//     { name: "Home", path: "/admin", icon: <FaHome /> },
//     { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
//     { name: "Manage Complaints", path: "/admin/complaints", icon: <FaExclamationCircle /> },
//   ];

//   return (
//     <aside className="w-64 bg-gray-800 text-white p-4 flex flex-col">
//       {/* Sidebar Header */}
//       <h1 className="text-xl font-bold mb-6 border-b border-gray-700 pb-3">
//         Admin Panel
//       </h1>

//       {/* Navigation Links */}
//       <nav className="flex flex-col gap-2">
//         {links.map((link) => (
//           <Link
//             key={link.name}
//             to={link.path}
//             className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${
//               location.pathname === link.path
//                 ? "bg-gray-700 font-semibold"
//                 : "hover:bg-gray-700"
//             }`}
//           >
//             {link.icon}
//             <span>{link.name}</span>
//           </Link>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// export default AdminSidebar;

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaUsers, FaExclamationCircle } from "react-icons/fa";

const AdminSidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Home", path: "/admin", icon: <FaHome /> },
    { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
    { name: "Manage Complaints", path: "/admin/complaints", icon: <FaExclamationCircle /> },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white p-4 flex flex-col">
      {/* Sidebar Header */}
      <h1 className="text-xl font-bold mb-6 border-b border-gray-700 pb-3">
        Admin Panel
      </h1>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${
              location.pathname === link.path
                ? "bg-gray-700 font-semibold"
                : "hover:bg-gray-700"
            }`}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;