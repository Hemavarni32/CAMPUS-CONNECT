// // import React, { useEffect, useState } from "react";
// // import { getAuth } from "firebase/auth";
// // import {
// //   getFirestore,
// //   collection,
// //   onSnapshot,
// //   doc,
// //   updateDoc,
// // } from "firebase/firestore";
// // import StaffSidebar from "../home/StaffSideBar";
// // import Navbar from "../pages/Navbar";
// // import Home from "../pages/Home";
// // import Profile from "../pages/Profile";
// // import PendingIssues from "../pages/PendingIssues";

// // const StaffDashboard = () => {
// //   const [user, setUser] = useState(null);
// //   const [complaints, setComplaints] = useState([]);
// //   const [page, setPage] = useState("home");

// //   const auth = getAuth();
// //   const db = getFirestore();

// //   // Fetch logged-in staff profile
// //   useEffect(() => {
// //     const currentUser = auth.currentUser;
// //     if (currentUser) {
// //       const userDoc = doc(db, "users", currentUser.uid);
// //       const unsubscribe = onSnapshot(userDoc, (docSnap) => {
// //         if (docSnap.exists()) {
// //           setUser({ id: currentUser.uid, ...docSnap.data() });
// //         }
// //       });
// //       return () => unsubscribe();
// //     }
// //   }, [auth, db]);

// //   // Fetch complaints
// //   useEffect(() => {
// //     const complaintsCol = collection(db, "complaints");
// //     const unsubscribe = onSnapshot(complaintsCol, (snapshot) => {
// //       const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
// //       setComplaints(data);
// //     });
// //     return () => unsubscribe();
// //   }, [db]);

// //   // Update complaint status (staff/admin) + optional description
// //   const updateStatus = async (id, newStatus, description = "") => {
// //     try {
// //       if (!id || !newStatus) return;
// //       const complaintRef = doc(db, "complaints", id);
// //       await updateDoc(complaintRef, {
// //         status: newStatus,
// //         completionDescription: description,
// //         completedAt: new Date(),
// //       });
// //       // TODO: trigger notification/email to student here
// //     } catch (error) {
// //       console.error("Error updating status:", error);
// //     }
// //   };

// //   // Add discussion
// //   const addDiscussion = async (complaintId, message) => {
// //     try {
// //       if (!complaintId || !message) return;
// //       const complaintRef = doc(db, "complaints", complaintId);
// //       const complaint = complaints.find((c) => c.id === complaintId);
// //       if (!complaint) return;

// //       const discussions = Array.isArray(complaint.discussions)
// //         ? complaint.discussions
// //         : [];

// //       discussions.push({
// //         userId: user?.id || "unknown",
// //         userName: user?.name || "Anonymous",
// //         role: user?.role || "staff",
// //         message: message || "",
// //         timestamp: new Date(),
// //       });

// //       await updateDoc(complaintRef, { discussions });
// //     } catch (error) {
// //       console.error("Error adding discussion:", error);
// //     }
// //   };

// //   if (!user) return <p className="p-6 text-gray-700">Loading user data...</p>;

// //   // Completed complaints for this staff's department
// //   const completedComplaints = complaints.filter(
// //     (c) =>
// //       c.status === "Completed" &&
// //       c.department === user.department
// //   );

// //   return (
// //     <div className="flex h-screen bg-gray-100">
// //       {/* Sidebar */}
// //       <StaffSidebar setPage={setPage} complaints={complaints} currentUser={user} />

// //       {/* Main Content */}
// //       <main className="flex-1 p-6 overflow-auto">
// //         {/* Navbar */}
// //         <Navbar user={user} />

// //         {/* Pages */}
// //         <div className="mt-4">
// //           {page === "home" && (
// //             <Home
// //               complaints={complaints}
// //               user={user}
// //               addDiscussion={addDiscussion}
// //               updateStatus={updateStatus}
// //               isStaff={true}
// //             />
// //           )}

// //           {page === "pendingTasks" && (
// //             <div className="flex flex-col gap-6">
// //               {/* Pending Complaints Table */}
// //               <PendingIssues
// //                 complaints={complaints}
// //                 currentUser={user}
// //                 updateStatus={updateStatus}
// //               />

// //               {/* Completed Complaints */}
// //               <div>
// //                 <h2 className="text-xl font-semibold mb-2">Completed Complaints</h2>
// //                 {completedComplaints.length === 0 ? (
// //                   <p className="text-gray-500">No completed complaints yet.</p>
// //                 ) : (
// //                   <div className="overflow-auto max-h-80">
// //                     <table className="min-w-full bg-white rounded-lg shadow">
// //                       <thead className="bg-gray-200">
// //                         <tr>
// //                           <th className="py-2 px-4 text-left">Title</th>
// //                           <th className="py-2 px-4 text-left">Reported By</th>
// //                           <th className="py-2 px-4 text-left">Priority</th>
// //                           <th className="py-2 px-4 text-left">Description</th>
// //                           <th className="py-2 px-4 text-left">Completed At</th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {completedComplaints.map((c) => (
// //                           <tr key={c.id} className="border-b hover:bg-gray-50">
// //                             <td className="py-2 px-4">{c.title}</td>
// //                             <td className="py-2 px-4">{c.userName} ({c.role})</td>
// //                             <td className="py-2 px-4">{c.priority}</td>
// //                             <td className="py-2 px-4">{c.completionDescription}</td>
// //                             <td className="py-2 px-4">{new Date(c.completedAt?.seconds * 1000).toLocaleString()}</td>
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           )}

// //           {page === "profile" && <Profile user={user} />}
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default StaffDashboard;

// import React, { useEffect, useState } from "react";
// import { getAuth } from "firebase/auth";
// import { getFirestore, collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
// import StaffSidebar from "../home/StaffSideBar";
// import Navbar from "../pages/Navbar";
// import Home from "../pages/Home";
// import Profile from "../pages/Profile";
// import PendingIssues from "../pages/PendingIssues";

// const StaffDashboard = () => {
//   const [user, setUser] = useState(null);
//   const [complaints, setComplaints] = useState([]);
//   const [page, setPage] = useState("home");

//   const auth = getAuth();
//   const db = getFirestore();

//   // Fetch logged-in staff
//   useEffect(() => {
//     const currentUser = auth.currentUser;
//     if (currentUser) {
//       const userDoc = doc(db, "users", currentUser.uid);
//       const unsubscribe = onSnapshot(userDoc, (docSnap) => {
//         if (docSnap.exists()) setUser({ id: currentUser.uid, ...docSnap.data() });
//       });
//       return () => unsubscribe();
//     }
//   }, [auth, db]);

//   // Fetch complaints live
//   useEffect(() => {
//     const complaintsCol = collection(db, "complaints");
//     const unsubscribe = onSnapshot(complaintsCol, (snapshot) => {
//       const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//       setComplaints(data);
//     });
//     return () => unsubscribe();
//   }, [db]);

//   // Update complaint status
//   const updateStatus = async (id, newStatus, description = "") => {
//     try {
//       if (!id || !newStatus) return;
//       await updateDoc(doc(db, "complaints", id), {
//         status: newStatus,
//         completionDescription: description,
//         completedAt: new Date(),
//       });
//     } catch (err) {
//       console.error("Error updating status:", err);
//     }
//   };

//   // Add discussion
//   const addDiscussion = async (complaintId, message) => {
//     try {
//       const complaintRef = doc(db, "complaints", complaintId);
//       const complaint = complaints.find((c) => c.id === complaintId);
//       if (!complaint) return;

//       const discussions = Array.isArray(complaint.discussions) ? complaint.discussions : [];
//       discussions.push({
//         userId: user?.id || "unknown",
//         userName: user?.name || "Anonymous",
//         role: user?.role || "staff",
//         message: message || "",
//         timestamp: new Date(),
//       });

//       await updateDoc(complaintRef, { discussions });
//     } catch (err) {
//       console.error("Error adding discussion:", err);
//     }
//   };

//   if (!user) return <p className="p-6 text-gray-700">Loading user data...</p>;

//   const pendingComplaints = complaints.filter(c => c.status !== "Completed" && c.department === user.department);
//   const completedComplaints = complaints.filter(c => c.status === "Completed" && c.department === user.department);

//   return (
//     <div className="flex h-screen bg-gray-100">
//       <StaffSidebar setPage={setPage} complaints={complaints} currentUser={user} />
//       <main className="flex-1 p-6 overflow-auto">
//         <Navbar user={user} />

//         <div className="mt-4">
//           {page === "home" && (
//             <Home
//               complaints={complaints}
//               user={user}
//               addDiscussion={addDiscussion}
//               updateStatus={updateStatus}
//               isStaff={true}
//             />
//           )}

//           {page === "pendingTasks" && (
//             <div className="flex flex-col gap-6">
//               <PendingIssues
//                 complaints={pendingComplaints}
//                 currentUser={user}
//                 updateStatus={updateStatus}
//               />

//               <div>
//                 <h2 className="text-xl font-semibold mb-2">Completed Complaints</h2>
//                 {completedComplaints.length === 0 ? (
//                   <p className="text-gray-500">No completed complaints yet.</p>
//                 ) : (
//                   <div className="overflow-auto max-h-80">
//                     <table className="min-w-full bg-white rounded-lg shadow">
//                       <thead className="bg-gray-200">
//                         <tr>
//                           <th className="py-2 px-4 text-left">Title</th>
//                           <th className="py-2 px-4 text-left">Reported By</th>
//                           <th className="py-2 px-4 text-left">Priority</th>
//                           <th className="py-2 px-4 text-left">Description</th>
//                           <th className="py-2 px-4 text-left">Completed At</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {completedComplaints.map(c => (
//                           <tr key={c.id} className="border-b hover:bg-gray-50">
//                             <td className="py-2 px-4">{c.title}</td>
//                             <td className="py-2 px-4">{c.userName} ({c.role})</td>
//                             <td className="py-2 px-4">{c.priority}</td>
//                             <td className="py-2 px-4">{c.completionDescription}</td>
//                             <td className="py-2 px-4">{new Date(c.completedAt?.seconds * 1000).toLocaleString()}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}

//           {page === "profile" && <Profile user={user} />}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default StaffDashboard;

import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import StaffSidebar from "../home/StaffSideBar";
import Navbar from "../pages/Navbar";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import PendingIssues from "../pages/PendingIssues";

const StaffDashboard = () => {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [page, setPage] = useState("home");

  const auth = getAuth();
  const db = getFirestore();

  // Fetch logged-in staff profile
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const userDoc = doc(db, "users", currentUser.uid);
      const unsubscribe = onSnapshot(userDoc, (docSnap) => {
        if (docSnap.exists()) {
          const userData = { id: currentUser.uid, ...docSnap.data() };
          // Redirect if not staff
          if (userData.role !== "staff") {
            window.location.href = "/student"; // send to student dashboard
            return;
          }
          setUser(userData);
        }
      });
      return () => unsubscribe();
    }
  }, [auth, db]);

  // Fetch complaints in real-time
  useEffect(() => {
    const complaintsCol = collection(db, "complaints");
    const unsubscribe = onSnapshot(complaintsCol, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setComplaints(data);
    });
    return () => unsubscribe();
  }, [db]);

  // Update complaint status + optional description
  const updateStatus = async (id, newStatus, description = "") => {
    try {
      if (!id || !newStatus) return;
      const complaintRef = doc(db, "complaints", id);
      await updateDoc(complaintRef, {
        status: newStatus,
        completionDescription: description,
        completedAt: new Date(),
      });
      // Notification/email is handled via Firebase Cloud Function
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Add discussion
  const addDiscussion = async (complaintId, message) => {
    try {
      if (!complaintId || !message) return;
      const complaintRef = doc(db, "complaints", complaintId);
      const complaint = complaints.find((c) => c.id === complaintId);
      if (!complaint) return;

      const discussions = Array.isArray(complaint.discussions)
        ? complaint.discussions
        : [];

      discussions.push({
        userId: user?.id || "unknown",
        userName: user?.name || "Anonymous",
        role: user?.role || "staff",
        message,
        timestamp: new Date(),
      });

      await updateDoc(complaintRef, { discussions });
    } catch (error) {
      console.error("Error adding discussion:", error);
    }
  };

  if (!user) return <p className="p-6 text-gray-700">Loading staff data...</p>;

  // Completed complaints for staff's department
  const completedComplaints = complaints.filter(
    (c) => c.status === "Completed" && c.department === user.department
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar only for staff */}
      <StaffSidebar setPage={setPage} complaints={complaints} currentUser={user} />

      <main className="flex-1 p-6 overflow-auto">
        <Navbar user={user} />

        <div className="mt-4">
          {page === "home" && (
            <Home
              complaints={complaints}
              user={user}
              addDiscussion={addDiscussion}
              updateStatus={updateStatus}
              isStaff={true}
            />
          )}

          {page === "pendingTasks" && (
            <div className="flex flex-col gap-6">
              <PendingIssues
                complaints={complaints}
                currentUser={user}
                updateStatus={updateStatus}
              />

              <div>
                <h2 className="text-xl font-semibold mb-2">Completed Complaints</h2>
                {completedComplaints.length === 0 ? (
                  <p className="text-gray-500">No completed complaints yet.</p>
                ) : (
                  <div className="overflow-auto max-h-80">
                    <table className="min-w-full bg-white rounded-lg shadow">
                      <thead className="bg-gray-200">
                        <tr>
                          <th className="py-2 px-4 text-left">Title</th>
                          <th className="py-2 px-4 text-left">Reported By</th>
                          <th className="py-2 px-4 text-left">Priority</th>
                          <th className="py-2 px-4 text-left">Description</th>
                          <th className="py-2 px-4 text-left">Completed At</th>
                        </tr>
                      </thead>
                      <tbody>
                        {completedComplaints.map((c) => (
                          <tr key={c.id} className="border-b hover:bg-gray-50">
                            <td className="py-2 px-4">{c.title}</td>
                            <td className="py-2 px-4">
                              {c.userName} ({c.role})
                            </td>
                            <td className="py-2 px-4">{c.priority}</td>
                            <td className="py-2 px-4">{c.completionDescription}</td>
                            <td className="py-2 px-4">
                              {c.completedAt
                                ? new Date(c.completedAt.seconds * 1000).toLocaleString()
                                : ""}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {page === "profile" && <Profile user={user} />}
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;