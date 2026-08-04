// import React, { useEffect, useState } from "react";
// import { db } from "../../firebase";
// import {
//   collection,
//   doc,
//   onSnapshot,
//   query,
//   orderBy,
//   updateDoc,
//   getDocs
// } from "firebase/firestore";

// export default function AdminDashboard() {
//   const [issues, setIssues] = useState([]);
//   const [staffList, setStaffList] = useState([]);
//   const [comments, setComments] = useState({});

//   // Fetch all issues
//   useEffect(() => {
//     const q = query(collection(db, "issues"), orderBy("timestamp", "desc"));
//     const unsubscribe = onSnapshot(q, snapshot => {
//       setIssues(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
//     });
//     return () => unsubscribe();
//   }, []);

//   // Fetch all staff users
//   useEffect(() => {
//     const fetchStaff = async () => {
//       const q = collection(db, "users");
//       const snapshot = await getDocs(q);
//       setStaffList(snapshot.docs
//         .map(doc => ({ id: doc.id, ...doc.data() }))
//         .filter(user => user.role === "staff"));
//     };
//     fetchStaff();
//   }, []);

//   // Fetch comments for each issue
//   useEffect(() => {
//     issues.forEach(issue => {
//       const commentsRef = collection(db, `issues/${issue.id}/comments`);
//       const unsubscribe = onSnapshot(
//         query(commentsRef, orderBy("timestamp", "asc")),
//         snapshot => {
//           setComments(prev => ({
//             ...prev,
//             [issue.id]: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
//           }));
//         }
//       );
//       return () => unsubscribe();
//     });
//   }, [issues]);

//   const assignStaff = async (issueId, staffId) => {
//     const issueRef = doc(db, "issues", issueId);
//     await updateDoc(issueRef, { assignedTo: staffId });
//   };

//   const updateStatus = async (issueId, status) => {
//     const issueRef = doc(db, "issues", issueId);
//     await updateDoc(issueRef, { status });
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Admin Dashboard</h2>
//       {issues.map(issue => (
//         <div key={issue.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
//           <h5>{issue.title} ({issue.category})</h5>
//           <p>{issue.description}</p>
//           <p>Status: {issue.status} | Votes: {issue.votes} | Assigned To: {issue.assignedTo || "None"}</p>

//           <div>
//             <label>Assign Staff:</label>
//             <select onChange={(e) => assignStaff(issue.id, e.target.value)} value={issue.assignedTo || ""}>
//               <option value="">Select Staff</option>
//               {staffList.map(staff => (
//                 <option key={staff.id} value={staff.id}>{staff.email}</option>
//               ))}
//             </select>
//           </div>

//           <button onClick={() => updateStatus(issue.id, "Open")}>Open</button>
//           <button onClick={() => updateStatus(issue.id, "In Progress")}>In Progress</button>
//           <button onClick={() => updateStatus(issue.id, "Resolved")}>Resolved</button>

//           <div style={{ marginTop: "10px" }}>
//             <h6>Comments:</h6>
//             {comments[issue.id]?.map(c => (
//               <p key={c.id} style={{ marginLeft: "10px" }}>• {c.text}</p>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
import React, { useState } from "react";
import AdminHome from "../pages/AdminHome";
import ManageUsers from "../pages/ManageUsers";
import ManageComplaints from "../pages/ManageComplaints";
import AdminSidebar from "../home/AdminSidebar";


export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <AdminHome />;
      case "manageUsers":
        return <ManageUsers />;
      case "manageComplaints":
        return <ManageComplaints />;
      default:
        return <AdminHome />;
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* <AdminSidebar setPage={setCurrentPage} /> */}
      <main className="flex-1 bg-gray-100 p-4">{renderPage()}</main>
    </div>
  );
}
