import React, { useState, useEffect } from "react";

const PendingIssues = ({ complaints, currentUser, updateStatus }) => {
  const [localComplaints, setLocalComplaints] = useState([]);
  const [completionText, setCompletionText] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // Initialize local complaints state
  useEffect(() => {
    if (complaints) {
      setLocalComplaints(
        complaints.filter(
          (c) =>
            c.status === "Pending" &&
            c.department === currentUser?.department
        )
      );
    }
  }, [complaints, currentUser]);

  const handleComplete = async (id) => {
    if (!completionText.trim()) {
      alert("Please add a completion description.");
      return;
    }

    try {
      // Call parent updateStatus (e.g., updates Firestore)
      await updateStatus(id, "Completed", completionText);

      // Update local state
      setLocalComplaints((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, status: "Completed", completionText } : c
        )
      );

      setCompletionText("");
      setSelectedId(null);
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to mark as completed.");
    }
  };

  if (!localComplaints || localComplaints.length === 0) {
    return <p className="text-gray-500">No pending complaints.</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Pending Complaints
      </h2>
      <div className="overflow-auto max-h-[500px]">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-2 px-4 text-left">Title</th>
              <th className="py-2 px-4 text-left">Reported By</th>
              <th className="py-2 px-4 text-left">Priority</th>
              <th className="py-2 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {localComplaints.map((c) => (
              <tr key={c.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{c.title}</td>
                <td className="py-2 px-4">
                  {c.userName} ({c.role})
                </td>
                <td className="py-2 px-4">{c.priority}</td>
                <td className="py-2 px-4 text-right">
                  {selectedId === c.id ? (
                    <div className="flex gap-2 items-center justify-end">
                      <input
                        type="text"
                        placeholder="Completion notes"
                        className="border rounded px-2 py-1 flex-1"
                        value={completionText}
                        onChange={(e) => setCompletionText(e.target.value)}
                      />
                      <button
                        className="bg-green-500 text-white px-2 py-1 rounded"
                        onClick={() => handleComplete(c.id)}
                      >
                        Complete
                      </button>
                      <button
                        className="bg-gray-300 px-2 py-1 rounded"
                        onClick={() => {
                          setSelectedId(null);
                          setCompletionText("");
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                      onClick={() => setSelectedId(c.id)}
                    >
                      Mark Completed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PendingIssues;