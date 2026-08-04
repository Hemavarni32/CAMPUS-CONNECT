import React, { useEffect, useState } from "react";
import { getFirestore, collection, query, where, onSnapshot, updateDoc, doc } from "firebase/firestore";

const StudentNotifications = ({ user }) => {
  const [notifications, setNotifications] = useState([]);
  const db = getFirestore();

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notifications"),
      where("userId", "==", user.id)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => b.timestamp?.seconds - a.timestamp?.seconds);
      setNotifications(notifs);
    });

    return () => unsubscribe();
  }, [db, user]);

  const markAsRead = async (notifId) => {
    try {
      await updateDoc(doc(db, "notifications", notifId), { read: true });
      // Optional: update local state immediately
      setNotifications((prev) =>
        prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">My Notifications</h2>

      {notifications.length === 0 ? (
        <p className="text-gray-500">No notifications yet.</p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`p-4 rounded-lg border transition cursor-pointer ${
                n.read
                  ? "bg-gray-100 border-gray-200"
                  : "bg-yellow-50 border-yellow-200 hover:bg-yellow-100"
              }`}
              onClick={() => markAsRead(n.id)}
            >
              <p className="font-semibold text-gray-800">{n.title}</p>
              <p className="text-gray-700">{n.message}</p>
              {n.timestamp && (
                <span className="text-xs text-gray-400 mt-1 block">
                  {n.timestamp.toDate().toLocaleString()}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentNotifications;