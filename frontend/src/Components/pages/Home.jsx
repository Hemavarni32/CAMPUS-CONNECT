// // import React, { useState } from "react";
// // import ComplaintCard from "./Card";

// // const Home = ({ complaints, user, addDiscussion, vote, updateStatus }) => {
// //   return (
// //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// //       {complaints.length === 0 && (
// //         <p className="text-gray-500 col-span-full">No complaints reported yet.</p>
// //       )}

// //       {complaints.map((c) => (
// //         <ComplaintCard
// //           key={c.id}
// //           complaint={c}
// //           currentUser={user}
// //           addDiscussion={addDiscussion}
// //           vote={vote}
// //           updateStatus={updateStatus}
// //         />
// //       ))}
// //     </div>
// //   );
// // };

// // export default Home;

// import React, { useMemo } from "react";
// import Card from "./Card";

// const Home = ({ complaints, currentUser, addDiscussion, updateStatus, isStaff }) => {
//   // Memoize sorted complaints to prevent unnecessary re-renders
//   const sortedComplaints = useMemo(() => {
//     if (!complaints) return [];

//     const active = [];
//     const completed = [];

//     // Separate active vs completed
//     complaints.forEach((c) => {
//       if (c.status === "Completed") completed.push(c);
//       else active.push(c);
//     });

//     // Sort active by priority: High > Medium > Low
//     const priorityOrder = { High: 1, Medium: 2, Low: 3 };
//     active.sort((a, b) => (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4));

//     // Sort completed by priority as well (optional)
//     completed.sort((a, b) => (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4));

//     return [...active, ...completed];
//   }, [complaints]);

//   return (
//     <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//       {sortedComplaints.length === 0 ? (
//         <p className="text-gray-600 col-span-full text-center">
//           No complaints available.
//         </p>
//       ) : (
//         sortedComplaints.map((complaint) => (
//           <Card
//             key={complaint.id}
//             complaint={complaint}
//             currentUser={currentUser}
//             addDiscussion={addDiscussion}
//             updateStatus={updateStatus}
//             isStaff={isStaff}
//           />
//         ))
//       )}
//     </div>
//   );
// };

// export default Home;

import React, { useEffect, useState } from "react";
import Card from "./Card";
import { getFirestore, collection, onSnapshot, doc, updateDoc } from "firebase/firestore";

const Home = ({ currentUser, isStaff }) => {
  const [complaints, setComplaints] = useState([]);
  const db = getFirestore();

  // Fetch complaints in real-time
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "complaints"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setComplaints(data);
    });

    return () => unsubscribe();
  }, [db]);

  // Update votes or status in Firestore
  const updateStatus = async (id, newStatusOrVotes, votesUpdate = null) => {
    try {
      const docRef = doc(db, "complaints", id);
      if (votesUpdate) {
        await updateDoc(docRef, { votes: votesUpdate });
      } else {
        await updateDoc(docRef, { status: newStatusOrVotes });
      }
    } catch (err) {
      console.error("Failed to update complaint:", err);
    }
  };

  // Add discussion
  const addDiscussion = async (id, message) => {
    try {
      const complaint = complaints.find((c) => c.id === id);
      if (!complaint) return;

      const updatedDiscussions = [
        ...(complaint.discussions || []),
        { message, userName: currentUser.name, role: currentUser.role },
      ];

      const docRef = doc(db, "complaints", id);
      await updateDoc(docRef, { discussions: updatedDiscussions });
    } catch (err) {
      console.error("Failed to add discussion:", err);
    }
  };

  // Sorting: Completed at bottom, then priority
  const sortedComplaints = [...complaints].sort((a, b) => {
    if (a.status === "Completed" && b.status !== "Completed") return 1;
    if (b.status === "Completed" && a.status !== "Completed") return -1;

    const priorityOrder = { High: 0, Medium: 1, Low: 2 };
    return (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3);
  });

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedComplaints.length === 0 ? (
        <p className="text-gray-500 col-span-full">No complaints to show.</p>
      ) : (
        sortedComplaints.map((c) => (
          <Card
            key={c.id}
            complaint={c}
            currentUser={currentUser}
            isStaff={isStaff}
            addDiscussion={addDiscussion}
            updateStatus={updateStatus}
          />
        ))
      )}
    </div>
  );
};

export default Home;
