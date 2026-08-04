// import React, { useState, useEffect } from "react";
// import { FaRegCommentDots, FaTimes } from "react-icons/fa";

// const Card = ({ complaint, currentUser, addDiscussion, updateStatus, isStaff }) => {
//   const [message, setMessage] = useState("");
//   const [chatOpen, setChatOpen] = useState(false);
//   const [userVote, setUserVote] = useState(0);

//   // Always read votes from the complaint prop (real-time)
//   const votes = complaint.votes || {};
//   const upVotes = Object.values(votes).filter(v => v === 1).length;
//   const downVotes = Object.values(votes).filter(v => v === -1).length;

//   // Sync user's current vote
//   useEffect(() => {
//     if (currentUser?.id && votes[currentUser.id]) setUserVote(votes[currentUser.id]);
//     else setUserVote(0);
//   }, [votes, currentUser]);

//   const handleVote = async (voteValue) => {
//     if (!currentUser?.id) return;

//     const newVote = voteValue === userVote ? 0 : voteValue; // toggle
//     const updatedVotes = { ...votes, [currentUser.id]: newVote };

//     await updateStatus(complaint.id, complaint.status, updatedVotes); // Firestore update
//   };

//   const handleAddDiscussion = async () => {
//     if (!message.trim()) return;
//     await addDiscussion(complaint.id, message);
//     setMessage("");
//   };

//   const priorityColors = {
//     High: "bg-red-500 text-white",
//     Medium: "bg-yellow-400 text-black",
//     Low: "bg-green-400 text-black",
//   };

//   return (
//     <div className="bg-white shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105">
//       {complaint.photo && <img src={complaint.photo} alt="Complaint" className="w-full h-52 object-cover" />}
//       <div className="p-4 flex flex-col gap-2">
//         <div className="flex justify-between items-start">
//           <h2 className="font-bold text-xl text-gray-800">{complaint.title}</h2>
//           <span className={`px-3 py-1 rounded-full text-sm ${priorityColors[complaint.priority] || priorityColors.Low}`}>
//             {complaint.priority}
//           </span>
//         </div>
//         <p className="text-gray-700 mt-1">{complaint.description}</p>
//         <p className="text-sm text-gray-500 mt-1">
//           Reported by <span className="font-semibold">{complaint.userName}</span> ({complaint.role || "N/A"}) |{" "}
//           {complaint.timestamp ? new Date(complaint.timestamp.seconds * 1000).toLocaleString() : "N/A"}
//         </p>
//         <p className="text-sm text-gray-500">Location: {complaint.location || "N/A"}</p>
//         <p className="text-sm text-gray-500">
//           Status: <span className={complaint.status === "Completed" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
//             {complaint.status}
//           </span>
//         </p>

//         {/* Votes */}
//         <div className="flex items-center gap-2 mt-2">
//           <div className="flex flex-col items-center">
//             <button onClick={() => handleVote(1)} className={`px-3 py-1 rounded ${userVote === 1 ? "bg-green-500 text-white" : "bg-gray-200 text-black"}`}>
//               👍
//             </button>
//             <span className="text-sm">{upVotes}</span>
//           </div>
//           <div className="flex flex-col items-center">
//             <button onClick={() => handleVote(-1)} className={`px-3 py-1 rounded ${userVote === -1 ? "bg-red-500 text-white" : "bg-gray-200 text-black"}`}>
//               👎
//             </button>
//             <span className="text-sm">{downVotes}</span>
//           </div>

//           <button onClick={() => setChatOpen(!chatOpen)} className="ml-auto bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-full flex items-center gap-1">
//             <FaRegCommentDots /> {complaint.discussions?.length || 0}
//           </button>
//         </div>

//         {isStaff && currentUser?.department === complaint.department && (
//           <button className="mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
//                   onClick={() => updateStatus(complaint.id, complaint.status === "Pending" ? "Completed" : "Pending")}>
//             Mark {complaint.status === "Pending" ? "Completed" : "Pending"}
//           </button>
//         )}

//         {chatOpen && (
//           <div className="mt-3 border rounded-lg p-3 bg-gray-50">
//             <div className="flex justify-between items-center mb-2">
//               <h3 className="font-semibold">Discussions</h3>
//               <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-gray-700">
//                 <FaTimes />
//               </button>
//             </div>
//             <div className="max-h-40 overflow-y-auto flex flex-col gap-2 mb-2">
//               {complaint.discussions?.map((d, idx) => (
//                 <div key={idx} className="text-sm">
//                   <span className="font-semibold">{d.userName} ({d.role || "N/A"}): </span>
//                   <span>{d.message}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex gap-2">
//               <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Add a discussion..."
//                      className="flex-1 border rounded px-2 py-1" />
//               <button onClick={handleAddDiscussion} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">
//                 Send
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Card;

import React, { useState, useEffect } from "react";
import { FaRegCommentDots, FaTimes } from "react-icons/fa";

const Card = ({ complaint, currentUser, addDiscussion, updateStatus, isStaff }) => {
  const [message, setMessage] = useState("");
  const [userVote, setUserVote] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);

  const votes = complaint.votes || {};
  const upVotes = Object.values(votes).filter(v => v === 1).length;
  const downVotes = Object.values(votes).filter(v => v === -1).length;

  useEffect(() => {
    if (currentUser?.id && votes[currentUser.id]) setUserVote(votes[currentUser.id]);
  }, [votes, currentUser]);

  const handleAddDiscussion = async () => {
    if (!message.trim()) return;
    await addDiscussion(complaint.id, message);
    setMessage("");
  };

  const handleVote = async (voteValue) => {
    if (!currentUser?.id) return;
    const newVote = voteValue === userVote ? 0 : voteValue;
    const updatedVotes = { ...votes, [currentUser.id]: newVote };
    try {
      await updateStatus(complaint.id, complaint.status, updatedVotes);
      setUserVote(newVote);
    } catch (err) {
      console.error("Error updating vote:", err);
    }
  };

  const priorityColors = {
    High: "bg-red-500 text-white",
    Medium: "bg-yellow-400 text-black",
    Low: "bg-green-400 text-black",
  };

  return (
    <div
      className={`bg-white shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105
        ${complaint.status === "Completed" ? "opacity-60 grayscale" : "opacity-100"}`}
    >
      {/* Photo */}
      {complaint.photo && (
        <img
          src={complaint.photo}
          alt="Complaint"
          className="w-full h-52 object-cover"
        />
      )}

      <div className="p-4 flex flex-col gap-2">
        {/* Header */}
        <div className="flex justify-between items-start">
          <h2 className={`font-bold text-xl ${complaint.status === "Completed" ? "text-gray-500" : "text-gray-800"}`}>
            {complaint.title}
          </h2>
          <span className={`px-3 py-1 rounded-full text-sm ${priorityColors[complaint.priority] || priorityColors.Low}`}>
            {complaint.priority}
          </span>
        </div>

        {/* Description & details */}
        <p className={`text-gray-700 mt-1 ${complaint.status === "Completed" ? "text-gray-500" : "text-gray-700"}`}>
          {complaint.description}
        </p>
        <p className={`text-sm mt-1 ${complaint.status === "Completed" ? "text-gray-400" : "text-gray-500"}`}>
          Reported by <span className="font-semibold">{complaint.userName}</span> ({complaint.role || "N/A"}) |{" "}
          {complaint.timestamp ? new Date(complaint.timestamp.seconds * 1000).toLocaleString() : "N/A"}
        </p>
        <p className={`text-sm ${complaint.status === "Completed" ? "text-gray-400" : "text-gray-500"}`}>
          Location: {complaint.location || "N/A"}
        </p>
        <p className={`text-sm ${complaint.status === "Completed" ? "text-gray-400" : "text-gray-500"}`}>
          Status: <span className={complaint.status === "Completed" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
            {complaint.status}
          </span>
        </p>

        {/* Votes & Chat toggle */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex flex-col items-center">
            <button
              onClick={() => handleVote(1)}
              className={`px-3 py-1 rounded ${userVote === 1 ? "bg-green-500 text-white" : "bg-gray-200 text-black"}`}
            >
              👍
            </button>
            <span className="text-sm text-gray-700">{upVotes}</span>
          </div>

          <div className="flex flex-col items-center">
            <button
              onClick={() => handleVote(-1)}
              className={`px-3 py-1 rounded ${userVote === -1 ? "bg-red-500 text-white" : "bg-gray-200 text-black"}`}
            >
              👎
            </button>
            <span className="text-sm text-gray-700">{downVotes}</span>
          </div>

          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="ml-auto bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-full flex items-center gap-1"
          >
            <FaRegCommentDots /> {complaint.discussions?.length || 0}
          </button>
        </div>

        {/* Staff action */}
        {isStaff && currentUser?.department === complaint.department && (
          <button
            className="mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
            onClick={() =>
              updateStatus(
                complaint.id,
                complaint.status === "Pending" ? "Completed" : "Pending"
              )
            }
          >
            Mark {complaint.status === "Pending" ? "Completed" : "Pending"}
          </button>
        )}

        {/* Discussions */}
        {chatOpen && (
          <div className="mt-3 border rounded-lg p-3 bg-gray-50">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Discussions</h3>
              <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-gray-700">
                <FaTimes />
              </button>
            </div>
            <div className="max-h-40 overflow-y-auto flex flex-col gap-2 mb-2">
              {complaint.discussions?.map((d, idx) => (
                <div key={idx} className="text-sm">
                  <span className="font-semibold">{d.userName} ({d.role}): </span>
                  <span>{d.message}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Add a discussion..."
                className="flex-1 border rounded px-2 py-1"
              />
              <button
                onClick={handleAddDiscussion}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
