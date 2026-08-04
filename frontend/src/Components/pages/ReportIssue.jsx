// import React, { useState } from "react";
// import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { getAuth } from "firebase/auth";
// import axios from "axios";

// const ReportIssue = ({ user }) => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [location, setLocation] = useState("");
//   const [department, setDepartment] = useState("");
//   const [priority, setPriority] = useState("Low");
//   const [photo, setPhoto] = useState(null);
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");

//   const auth = getAuth();
//   const db = getFirestore();

//   // Upload image to Cloudinary
//   const handlePhotoUpload = async () => {
//     if (!photo) return "";
//     const formData = new FormData();
//     formData.append("file", photo);
//     formData.append("upload_preset", "YOUR_UNSIGNED_UPLOAD_PRESET"); // Replace
//     try {
//       const res = await axios.post(
//         "https://api.cloudinary.com/v1_1/YOUR_CLOUDINARY_CLOUD_NAME/image/upload",
//         formData
//       );
//       return res.data.secure_url;
//     } catch (error) {
//       console.error("Cloudinary upload error:", error);
//       return "";
//     }
//   };

//   // Submit complaint
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);

//     try {
//       const currentUser = auth.currentUser;
//       if (!currentUser) throw new Error("User not logged in");

//       // Upload photo first
//       const photoURL = await handlePhotoUpload();

//       // Add complaint to Firestore
//       await addDoc(collection(db, "complaints"), {
//         userId: currentUser.uid || "unknown",
//         userName: user?.name || "Anonymous",
//         userRole: user?.role || "student",
//         title: title || "",
//         description: description || "",
//         location: location || "",
//         department: department || "",
//         priority: priority || "Low",
//         photoURL: photoURL || "",
//         status: "Pending",
//         upvotes: 0,
//         downvotes: 0,
//         discussions: [],
//         createdAt: serverTimestamp(),
//       });

//       setMessage("Complaint submitted successfully ✅");
//       // Reset form
//       setTitle("");
//       setDescription("");
//       setLocation("");
//       setDepartment("");
//       setPriority("Low");
//       setPhoto(null);
//     } catch (error) {
//       console.error("Error submitting complaint:", error);
//       setMessage("Error submitting complaint ❌");
//     }

//     setSubmitting(false);
//     setTimeout(() => setMessage(""), 3000);
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
//       <h2 className="text-2xl font-bold mb-4 text-gray-800">Report an Issue</h2>

//       {message && <p className="mb-4 text-green-600">{message}</p>}

//       <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//         <input
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           required
//         />
//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           required
//         />
//         <input
//           type="text"
//           placeholder="Location"
//           value={location}
//           onChange={(e) => setLocation(e.target.value)}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         />
//         <select
//           value={department}
//           onChange={(e) => setDepartment(e.target.value)}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           required
//         >
//           <option value="">Select Department</option>
//           <option value="CSE">CSE</option>
//           <option value="ECE">ECE</option>
//           <option value="MECH">MECH</option>
//           <option value="CIVIL">CIVIL</option>
//         </select>
//         <select
//           value={priority}
//           onChange={(e) => setPriority(e.target.value)}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         >
//           <option value="Low">Low</option>
//           <option value="Medium">Medium</option>
//           <option value="High">High</option>
//         </select>
//         <input
//           type="file"
//           onChange={(e) => setPhoto(e.target.files[0])}
//           className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
//         />
//         <button
//           type="submit"
//           disabled={submitting}
//           className={`bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition ${
//             submitting ? "opacity-50 cursor-not-allowed" : ""
//           }`}
//         >
//           {submitting ? "Submitting..." : "Submit"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ReportIssue;

import React, { useState } from "react";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import axios from "axios";

const ReportIssue = ({ user }) => {
  const db = getFirestore();
  const auth = getAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("Low");
  const [location, setLocation] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const departments = ["Electrical", "Maintainence", "IT", "Civil", "Mechanical","Computer Science","Biotechnology"];
  const priorities = ["Low", "Medium", "High"];

  // Upload photo to Cloudinary
  const handlePhotoUpload = async (file) => {
    if (!file) return "";
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "YOUR_CLOUDINARY_PRESET"); // replace with your preset
    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/YOUR_CLOUDINARY_CLOUD_NAME/image/upload",
        formData
      );
      return response.data.secure_url;
    } catch (err) {
      console.error("Cloudinary upload error:", err);
      return "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !department || !priority || !location) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);
    let photoUrl = "";
    if (photo) {
      photoUrl = await handlePhotoUpload(photo);
    }

    try {
      const currentUser = auth.currentUser;
      await addDoc(collection(db, "complaints"), {
        title,
        description,
        department,
        priority,
        location,
        photo: photoUrl || "",
        userId: currentUser.uid,
        userName: user.name || "Unknown",
        role: user.role || "student",
        status: "Pending",
        votes: {},
        discussions: [],
        timestamp: serverTimestamp(),
      });

      // Reset form
      setTitle("");
      setDescription("");
      setDepartment("");
      setPriority("Low");
      setLocation("");
      setPhoto(null);
      alert("Complaint submitted successfully!");
    } catch (error) {
      console.error("Error submitting complaint:", error);
      alert("Failed to submit complaint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // <form className="bg-white shadow-md rounded p-6 flex flex-col gap-4" onSubmit={handleSubmit}>
    //   <h2 className="text-xl font-bold">Report an Issue</h2>

    //   <input
    //     type="text"
    //     placeholder="Title"
    //     value={title}
    //     onChange={(e) => setTitle(e.target.value)}
    //     className="border p-2 rounded"
    //     required
    //   />

    //   <textarea
    //     placeholder="Description"
    //     value={description}
    //     onChange={(e) => setDescription(e.target.value)}
    //     className="border p-2 rounded"
    //     rows={4}
    //     required
    //   />

    //   <select
    //     value={department}
    //     onChange={(e) => setDepartment(e.target.value)}
    //     className="border p-2 rounded"
    //     required
    //   >
    //     <option value="">Select Department</option>
    //     {departments.map((dep) => (
    //       <option key={dep} value={dep}>{dep}</option>
    //     ))}
    //   </select>

    //   <select
    //     value={priority}
    //     onChange={(e) => setPriority(e.target.value)}
    //     className="border p-2 rounded"
    //     required
    //   >
    //     {priorities.map((p) => (
    //       <option key={p} value={p}>{p}</option>
    //     ))}
    //   </select>

    //   <input
    //     type="text"
    //     placeholder="Location"
    //     value={location}
    //     onChange={(e) => setLocation(e.target.value)}
    //     className="border p-2 rounded"
    //     required
    //   />

    //   <input
    //     type="file"
    //     accept="image/*"
    //     onChange={(e) => setPhoto(e.target.files[0])}
    //     className="border p-2 rounded"
    //   />

    //   <button
    //     type="submit"
    //     className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
    //     disabled={loading}
    //   >
    //     {loading ? "Submitting..." : "Submit"}
    //   </button>
    // </form>
    <form
  className="bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-5 max-w-lg mx-auto"
  onSubmit={handleSubmit}
>
  <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
    Report an Issue
  </h2>

  <input
    type="text"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
    required
  />

  <textarea
    placeholder="Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
    rows={5}
    required
  />

  <select
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
    required
  >
    <option value="">Select Department</option>
    {departments.map((dep) => (
      <option key={dep} value={dep}>{dep}</option>
    ))}
  </select>

  <select
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
    required
  >
    {priorities.map((p) => (
      <option key={p} value={p}>{p}</option>
    ))}
  </select>

  <input
    type="text"
    placeholder="Location"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
    required
  />

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setPhoto(e.target.files[0])}
    className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
  />

  <button
    type="submit"
    className={`bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-200 ${
      loading ? "opacity-50 cursor-not-allowed" : ""
    }`}
    disabled={loading}
  >
    {loading ? "Submitting..." : "Submit"}
  </button>
</form>

  );
};

export default ReportIssue;