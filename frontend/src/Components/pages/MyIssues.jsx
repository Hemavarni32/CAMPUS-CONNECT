// import React, { useState } from "react";
// import Card from "./Card";

// const MyIssues = ({ complaints, userId, updateStatus }) => {
//   const [filter, setFilter] = useState("All");

//   // Filter complaints belonging to the logged-in student
//   const myComplaints = complaints
//     ? complaints.filter((c) => c.userId === userId)
//     : [];

//   // Apply status filter
//   const filteredComplaints =
//     filter === "All"
//       ? myComplaints
//       : myComplaints.filter((c) => c.status === filter);

//   return (
//     <div>
//   {/* Filter Buttons */}
//   <div className="mb-4 flex gap-3">
//     {["All", "Pending", "Completed"].map((status) => (
//       <button
//         key={status}
//         onClick={() => setFilter(status)}
//         className={`px-4 py-2 rounded transition ${
//           filter === status
//             ? "bg-blue-500 text-white"
//             : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//         }`}
//       >
//         {status}
//       </button>
//     ))}
//   </div>

//   {/* Complaints Grid */}
//   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//     {filteredComplaints.length === 0 ? (
//       <p className="text-gray-600">No complaints found.</p>
//     ) : (
//       filteredComplaints.map((c) => (
//         <div key={c.id}>
//           <Card
//             title={c.title}
//             description={c.description}
//             status={c.status}
//           />
//           {c.status === "Pending" && (
//             <button
//               onClick={() => updateStatus(c.id, "Completed")}
//               className="mt-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition"
//             >
//               Mark as Completed
//             </button>
//           )}
//         </div>
//       ))
//     )}
//   </div>
// </div>

//   );
// };

// export default MyIssues;

import React from "react";

const MyIssues = ({ complaints, userId }) => {
  const myComplaints = complaints.filter((c) => c.userId === userId);

  if (myComplaints.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-md text-gray-700">
        <h2 className="text-xl font-semibold mb-4">My Issues</h2>
        <p>You have not reported any issues yet.</p>
      </div>
    );
  }

  return (
    // <div className="space-y-4">
    //   <h2 className="text-2xl font-bold mb-4 text-gray-800">My Issues</h2>

    //   {myComplaints.map((issue) => (
    //     <div
    //       key={issue.id}
    //       className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row md:justify-between items-start md:items-center"
    //     >
    //       <div className="flex-1">
    //         <h3 className="text-lg font-semibold text-gray-700">{issue.title}</h3>
    //         <p className="text-gray-600">{issue.description}</p>
    //         <p className="text-sm text-gray-500 mt-1">
    //           Status:{" "}
    //           <span
    //             className={`font-semibold ${
    //               issue.status === "Pending" ? "text-red-500" : "text-green-500"
    //             }`}
    //           >
    //             {issue.status}
    //           </span>
    //         </p>
    //       </div>

    //       {/* Students cannot mark as completed, only staff/admin can */}
    //     </div>
    //   ))}
    // </div>
    <div className="space-y-6">
  <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">My Issues</h2>

  {myComplaints.map((issue) => (
    <div
      key={issue.id}
      className="bg-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row md:justify-between items-start md:items-center hover:shadow-xl transition duration-200"
    >
      <div className="flex-1">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{issue.title}</h3>
        <p className="text-gray-600">{issue.description}</p>
      </div>

      {/* Status on the right */}
      <span
        className={`mt-4 md:mt-0 inline-block px-4 py-2 text-sm font-semibold rounded-full ${
          issue.status === "Pending"
            ? "bg-red-100 text-red-700"
            : "bg-green-100 text-green-700"
        }`}
      >
        {issue.status}
      </span>
    </div>
  ))}
</div>

  );
};

export default MyIssues;