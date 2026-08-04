import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import SideBar from "../home/SideBar";
import Navbar from "../pages/Navbar";
import Home from "../pages/Home";
import MyIssues from "../pages/MyIssues";
import Profile from "../pages/Profile";
import ReportIssue from "../pages/ReportIssue";

const StudentDashboard = () => {
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [page, setPage] = useState("home");

  const auth = getAuth();
  const db = getFirestore();

  // Fetch logged-in user profile
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const userDoc = doc(db, "users", currentUser.uid);
      const unsubscribe = onSnapshot(userDoc, (docSnap) => {
        if (docSnap.exists()) {
          setUser({ id: currentUser.uid, ...docSnap.data() });
        }
      });
      return () => unsubscribe();
    }
  }, [auth, db]);

  // Fetch complaints
  useEffect(() => {
    const complaintsCol = collection(db, "complaints");
    const unsubscribe = onSnapshot(complaintsCol, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setComplaints(data);
    });
    return () => unsubscribe();
  }, [db]);

  // Update complaint status (staff/admin)
  const updateStatus = async (id, newStatus) => {
    try {
      if (!id || !newStatus) return;
      const complaintRef = doc(db, "complaints", id);
      await updateDoc(complaintRef, { status: newStatus });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Add discussion safely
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
        role: user?.role || "student",
        message: message || "",
        timestamp: new Date(),
      });

      await updateDoc(complaintRef, { discussions });
    } catch (error) {
      console.error("Error adding discussion:", error);
    }
  };

  // Vote safely
  const vote = async (complaintId, type) => {
    try {
      if (!complaintId || !type) return;

      const complaintRef = doc(db, "complaints", complaintId);
      const complaint = complaints.find((c) => c.id === complaintId);
      if (!complaint) return;

      const upvotes = Number(complaint.upvotes) || 0;
      const downvotes = Number(complaint.downvotes) || 0;

      const updateData =
        type === "upvote"
          ? { upvotes: upvotes + 1 }
          : { downvotes: downvotes + 1 };

      await updateDoc(complaintRef, updateData);
    } catch (error) {
      console.error("Error voting:", error);
    }
  };

  if (!user) return <p className="p-6 text-gray-700">Loading...</p>;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <SideBar setPage={setPage} complaints={complaints} userId={user.id} user={user} />
      {/* <SideBar setPage={setPage}  /> */}

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Navbar */}
        <Navbar user={user} />

        {/* Pages */}
        <div className="mt-4">
          {page === "home" && (
            <Home
              complaints={complaints}
              user={user}
              addDiscussion={addDiscussion}
              vote={vote}
              updateStatus={updateStatus}
            />
          )}
          {page === "myIssues" && (
            <MyIssues
              complaints={complaints}
              userId={user.id}
              updateStatus={updateStatus}
            />
          )}
          {page === "profile" && <Profile user={user} />}
          {page === "reportIssue" && <ReportIssue user={user} />}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;