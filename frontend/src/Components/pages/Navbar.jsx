import React, { useState, useEffect } from "react";
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import {
  collection,
  query,
  where,
  onSnapshot,
  orderBy,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase";
import {
  requestForToken,
  onMessageListener,
} from "../../firebase";
import { BsBell } from "react-icons/bs";
import logo from "../../assets/logoNew.jpg";

const Navbar = ({ user }) => {
  const auth = getAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  // Fetch notifications in real-time
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, "notifications"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setNotifications(notifs);
    });

    return () => unsub();
  }, [user]);

  // Setup FCM token + listener
  useEffect(() => {
    if (!user?.uid) return;

    requestForToken(user.uid);           // ask permission + save token

    const unsubscribe = onMessageListener().then((payload) => {
      console.log("Foreground notification:", payload);
      alert(`${payload.notification.title}: ${payload.notification.body}`);
    });

    return () => {
      if (unsubscribe && typeof unsubscribe === "function") unsubscribe();
    };
  }, [user]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      for (const n of notifications.filter((n) => !n.read)) {
        await updateDoc(doc(db, "notifications", n.id), { read: true });
      }
    } catch (err) {
      console.error("Error marking notifications read:", err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // return (
  //   <div className="flex justify-between items-center bg-white p-4 shadow-md sticky top-0 z-50">
  //     <h1 className="text-xl font-bold text-gray-800">Campus Voice</h1>

  //     <div className="flex items-center gap-4 relative">
  //       {/* Notifications */}
  //       <div className="relative">
  //         <button onClick={() => setOpen((prev) => !prev)} className="relative">
  //           <BsBell className="w-6 h-6 text-gray-700" />
  //           {unreadCount > 0 && (
  //             <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
  //               {unreadCount}
  //             </span>
  //           )}
  //         </button>

  //         {open && (
  //           <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg p-3 max-h-96 overflow-y-auto z-50">
  //             <div className="flex justify-between items-center mb-2">
  //               <h2 className="font-semibold">Notifications</h2>
  //               {unreadCount > 0 && (
  //                 <button onClick={markAllAsRead} className="text-xs text-blue-600">
  //                   Mark all as read
  //                 </button>
  //               )}
  //             </div>
  //             {notifications.length === 0 ? (
  //               <p className="text-gray-500 text-sm">No notifications yet.</p>
  //             ) : (
  //               notifications.map((n) => (
  //                 <div
  //                   key={n.id}
  //                   className={`p-2 mb-2 rounded ${
  //                     n.read ? "bg-gray-100" : "bg-blue-50"
  //                   }`}
  //                 >
  //                   <p className="text-sm font-medium">{n.title}</p>
  //                   <p className="text-xs text-gray-600">{n.message}</p>
  //                 </div>
  //               ))
  //             )}
  //           </div>
  //         )}
  //       </div>

  //       {/* Profile */}
  //       <img
  //         src={
  //           user?.photo ||
  //           "https://res.cloudinary.com/demo/image/upload/w_40,h_40,c_fill,g_face,r_max/sample.jpg"
  //         }
  //         alt="Profile"
  //         className="w-10 h-10 rounded-full cursor-pointer"
  //       />

  //       <button
  //         onClick={handleLogout}
  //         className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
  //       >
  //         Logout
  //       </button>
  //     </div>
  //   </div>
  // );
return (
  <div className="w-full flex items-center justify-between bg-black text-white px-6 py-4 shadow-md fixed top-0 left-0 z-50">
    {/* Left (Logo) */}
    <div className="flex items-center ml-5 gap-4">
      <img
        src={logo} 
        alt="Logo"
        className="w-10 h-10"
      />
    </div>

    {/* Center (App Name) */}
    <h1 className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold text-white">
      Campus Connect
    </h1>

    {/* Right (Notifications + Profile + Logout) */}
    <div className="flex items-center gap-8 relative">
      {/* Notifications */}
      <div className="relative">
        <button onClick={() => setOpen((prev) => !prev)} className="relative">
          <BsBell className="w-6 h-6 text-white" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg rounded-lg p-3 max-h-96 overflow-y-auto z-50">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold">Notifications</h2>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-blue-600"
                >
                  Mark all as read
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p className="text-gray-500 text-sm">No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-2 mb-2 rounded ${
                    n.read ? "bg-gray-100" : "bg-blue-50"
                  }`}
                >
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-gray-600">{n.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Profile */}
      <img
        src={
          user?.photo ||
          "https://res.cloudinary.com/demo/image/upload/w_40,h_40,c_fill,g_face,r_max/sample.jpg"
        }
        alt="Profile"
        className="w-10 h-10 rounded-full cursor-pointer"
      />

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
      >
        Logout
      </button>
    </div>
  </div>
);

};

export default Navbar;