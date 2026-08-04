import React, { useEffect, useState } from "react";
import { getFirestore, collection, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import AdminSidebar from "../home/AdminSidebar";

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const db = getFirestore();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "complaints"), (snapshot) => {
      setComplaints(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [db]);

  const updateStatus = async (id, status) => {
    const complaintRef = doc(db, "complaints", id);
    await updateDoc(complaintRef, { status });
  };

  const removeComplaint = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    const complaintRef = doc(db, "complaints", id);
    await deleteDoc(complaintRef);
  };

  return (
    <div className="flex">

      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Manage Complaints</h2>
        {complaints.length === 0 ? (
          <p>No complaints found.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {complaints.map(c => (
              <div key={c.id} className={`bg-white p-4 rounded shadow ${c.status === "Completed" ? "opacity-60" : ""}`}>
                <h3 className="font-semibold text-lg">{c.title}</h3>
                <p>{c.description}</p>
                <p className="text-sm text-gray-500">
                  Reported by {c.userName} ({c.role}) | {c.department} | {c.priority} | {c.location}
                </p>
                <p className="mt-1">Status: <span className={c.status === "Completed" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>{c.status}</span></p>

                <div className="mt-2 flex gap-2">
                  {c.status !== "Completed" && (
                    <button
                      onClick={() => updateStatus(c.id, "Completed")}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Mark Completed
                    </button>
                  )}
                  {c.status !== "Pending" && (
                    <button
                      onClick={() => updateStatus(c.id, "Pending")}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Mark Pending
                    </button>
                  )}
                  <button
                    onClick={() => removeComplaint(c.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageComplaints;