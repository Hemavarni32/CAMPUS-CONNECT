import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  doc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  deleteDoc,
  getDocs,
} from "firebase/firestore";

export default function AdminHome() {
  const [issues, setIssues] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [comments, setComments] = useState({});

  // Fetch all issues
  useEffect(() => {
    const q = query(collection(db, "issues"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setIssues(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Fetch all staff
  useEffect(() => {
    const fetchStaff = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      setStaffList(
        snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((user) => user.role === "staff")
      );
    };
    fetchStaff();
  }, []);

  // Fetch comments for each issue
  useEffect(() => {
    const unsubscribes = issues.map((issue) => {
      const commentsRef = collection(db, `issues/${issue.id}/comments`);
      return onSnapshot(
        query(commentsRef, orderBy("timestamp", "asc")),
        (snapshot) => {
          setComments((prev) => ({
            ...prev,
            [issue.id]: snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
          }));
        }
      );
    });

    return () => unsubscribes.forEach((unsub) => unsub());
  }, [issues]);

  const assignStaff = async (issueId, staffId) => {
    const issueRef = doc(db, "issues", issueId);
    await updateDoc(issueRef, { assignedTo: staffId });
  };

  const updateStatus = async (issueId, status) => {
    const issueRef = doc(db, "issues", issueId);
    await updateDoc(issueRef, { status });
  };

  const removeIssue = async (issueId) => {
    if (window.confirm("Are you sure you want to remove this complaint?")) {
      await deleteDoc(doc(db, "issues", issueId));
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Admin Home</h2>

      {issues.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        issues.map((issue) => (
          <div
            key={issue.id}
            className={`bg-white p-4 rounded-xl shadow-md ${
              issue.status === "Resolved" ? "opacity-60" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">{issue.title}</h3>
              <span
                className={`px-2 py-1 rounded-full text-sm ${
                  issue.status === "Resolved"
                    ? "bg-green-400 text-white"
                    : issue.status === "In Progress"
                    ? "bg-yellow-400 text-black"
                    : "bg-red-500 text-white"
                }`}
              >
                {issue.status}
              </span>
            </div>
            <p>{issue.description}</p>
            <p className="text-sm text-gray-500 mt-1">
              Category: {issue.category} | Reported By: {issue.userName} ({issue.role})
            </p>
            <p className="text-sm text-gray-500">
              Assigned To:{" "}
              {staffList.find((s) => s.id === issue.assignedTo)?.email || "None"}
            </p>

            <div className="mt-2 flex gap-2 flex-wrap">
              <label className="flex items-center gap-2">
                Assign Staff:
                <select
                  onChange={(e) => assignStaff(issue.id, e.target.value)}
                  value={issue.assignedTo || ""}
                  className="border rounded px-2 py-1"
                >
                  <option value="">Select Staff</option>
                  {staffList.map((staff) => (
                    <option key={staff.id} value={staff.id}>
                      {staff.email}
                    </option>
                  ))}
                </select>
              </label>

              <button
                onClick={() => updateStatus(issue.id, "Open")}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Open
              </button>
              <button
                onClick={() => updateStatus(issue.id, "In Progress")}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                In Progress
              </button>
              <button
                onClick={() => updateStatus(issue.id, "Resolved")}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Resolved
              </button>
              <button
                onClick={() => removeIssue(issue.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>

            <div className="mt-2">
              <h4 className="font-semibold">Comments:</h4>
              {comments[issue.id]?.map((c) => (
                <p key={c.id} className="ml-2">
                  • {c.text}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}