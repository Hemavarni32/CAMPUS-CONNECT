import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";

const Profile = () => {
  const auth = getAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const docRef = doc(db, "users", currentUser.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUserData(docSnap.data());
      } else {
        console.error("No such user document!");
      }
      setLoading(false);
    };

    fetchUserData();
  }, [auth.currentUser]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!userData) return <p className="text-center mt-10">User data not found</p>;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md mx-auto flex flex-col items-center gap-6">
      <h2 className="text-3xl font-extrabold text-gray-800 border-b pb-2 w-full text-center">Profile</h2>

      <img
        src={userData.photo || "https://res.cloudinary.com/demo/image/upload/w_100,h_100,c_fill,g_face,r_max/sample.jpg"}
        alt="Profile"
        className="w-32 h-32 rounded-full object-cover border-2 border-indigo-500 shadow-sm"
      />

      <div className="flex flex-col gap-2 text-gray-700 w-full text-center">
        <p><span className="font-semibold text-gray-800">Name:</span> {userData.name || "Anonymous"}</p>
        <p><span className="font-semibold text-gray-800">Roll No:</span> {userData.rollNo || "N/A"}</p>
        <p><span className="font-semibold text-gray-800">Reg No:</span> {userData.regNumber || "N/A"}</p>
        <p><span className="font-semibold text-gray-800">Email:</span> {userData.email || "N/A"}</p>
        <p><span className="font-semibold text-gray-800">Department:</span> {userData.department || "N/A"}</p>
        <p><span className="font-semibold text-gray-800">Role:</span> {userData.role || "N/A"}</p>
      </div>
    </div>
  );
};

export default Profile;