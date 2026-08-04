// // // src/components/Login/Login.jsx
// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { auth, db } from "../../firebase";
// // import { signInWithEmailAndPassword } from "firebase/auth";
// // import { doc, getDoc } from "firebase/firestore";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();

// //   const submitForm = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       const userCredential = await signInWithEmailAndPassword(auth, email, password);
// //       const user = userCredential.user;

// //       const userDoc = await getDoc(doc(db, "users", user.uid));

// //       if (userDoc.exists()) {
// //         const role = userDoc.data().role;

// //         if (role === "admin") navigate("/admin");
// //         else if (role === "staff") navigate("/staff");
// //         else navigate("/student");
// //       } else {
// //         setError("No user role found. Please contact admin.");
// //       }
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //     setLoading(false);
// //   };

// //   return (
// //     <div className="vh-100 d-flex justify-content-center align-items-center">
// //       <div className="login-background" />

// //       <div className="card shadow p-4" style={{ width: "400px" }}>
// //         <img className="img mb-3 mx-auto" src="/logo.png" alt="Logo" width="100" />
// //         <h2 className="text-center mb-4">Login</h2>

// //         {error && <p className="text-danger text-center">{error}</p>}

// //         <form onSubmit={submitForm}>
// //           {/* Email */}
// //           <div className="mb-3">
// //             <label className="form-label">Email address</label>
// //             <input
// //               type="email"
// //               className="form-control"
// //               placeholder="Enter email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />
// //           </div>

// //           {/* Password */}
// //           <div className="mb-3">
// //             <label className="form-label">Password</label>
// //             <input
// //               type="password"
// //               className="form-control"
// //               placeholder="Enter password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               required
// //             />
// //           </div>

// //           {/* Submit */}
// //           <button
// //             type="submit"
// //             className="btn btn-primary w-100"
// //             disabled={loading}
// //           >
// //             {loading ? "Logging in..." : "Login"}
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // }


// // // import React, { useState } from "react";
// // // import "./Login.css";
// // // import Chatbot from "./Chatbot";
// // // import logoNew from "../../assets/logoNew.png"; // Corrected spelling

// // // export default function Login() {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");

// // //   const handleLogin = (e) => {
// // //     e.preventDefault();
// // //     console.log("Login Attempt:", { email, password });
// // //     alert(`Logging in with Email: ${email}`);
// // //   };

// // //   return (
// // //     <div className="login-page">
// // //       {/* Floating Logo + Cloud Name */}
// // //       <div className="logo-container">
// // //         <div className="cloud-name">CampusCareBot</div>
// // //         <img src={logoNew} alt="App Logo" className="floating-logo" />
// // //       </div>

// // //       {/* Login Card */}
// // //       <div className="login-card">
// // //         <h2>Login</h2>
// // //         <form onSubmit={handleLogin}>
// // //           <input
// // //             type="email"
// // //             placeholder="Email"
// // //             value={email}
// // //             onChange={(e) => setEmail(e.target.value)}
// // //             required
// // //           />
// // //           <input
// // //             type="password"
// // //             placeholder="Password"
// // //             value={password}
// // //             onChange={(e) => setPassword(e.target.value)}
// // //             required
// // //           />
// // //           <button type="submit">Login</button>
// // //         </form>
// // //       </div>

// // //       {/* Floating Chatbot */}
// // //       <Chatbot />
// // //     </div>
// // //   );
// // // }

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { auth, db } from "../../firebase";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import register from "../../assets/register.jpg";
// import main from "../../assets/main.jpg";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const submitForm = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const userCredential = await signInWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );
//       const user = userCredential.user;

//       const userDoc = await getDoc(doc(db, "users", user.uid));

//       if (userDoc.exists()) {
//         const role = userDoc.data().role;
//         if (role === "admin") navigate("/admin");
//         else if (role === "staff") navigate("/staff");
//         else navigate("/student");
//       } else {
//         setError("No user role found. Please contact admin.");
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="mt-5 flex text-amber-50 bg-[#FCFCFC] w-full gap-px">
//       {/* Left Section with image and text */}
//       <section className="relative inline-block">
//         <img src={register} alt="" className="h-138.5 w-190 z-0" />
//         <p className="absolute top-2 left-1/2 -translate-x-1/2 -ml-35 text-3xl font-bold pt-20">
//           Welcome Back
//         </p>
//         <div className="absolute top-32 left-1/2 -translate-x-1/2 -ml-35 flex items-center space-x-4 flex-col gap-3">
//           <img src={main} alt="" className="w-30 rounded-b-full pt-15" />
//           <p className="text-xl font-bold">Campus Connect</p>
//           <p className="text-xl font-bold max-w-2xl ml-18 pt-10">
//             "Your voice matters—login and continue making an Impact"
//           </p>
//         </div>
//       </section>

//       {/* Right Section with form */}
//       <section className="text-black pt-13 flex flex-col gap-5">
//         <div className="bg-white rounded-2xl p-10 w-[400px] flex flex-col gap-6">
//     <h2 className="font-bold text-4xl text-center text-[#1250A3]">Login</h2>
//     {error && <p className="text-red-600 text-center">{error}</p>}

//     <form onSubmit={submitForm} className="flex flex-col gap-6">
//       {/* Email */}
//       <div className="flex flex-col">
//         <label className="font-semibold text-lg">Email:</label>
//         <input
//           type="email"
//           className="border border-gray-300 w-full px-4 py-3 mt-2 rounded-md focus:ring-2 focus:ring-[#1250A3] outline-none text-lg"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//       </div>

//       {/* Password */}
//       <div className="flex flex-col">
//         <label className="font-semibold text-lg">Password:</label>
//         <input
//           type="password"
//           className="border border-gray-300 w-full px-4 py-3 mt-2 rounded-md focus:ring-2 focus:ring-[#1250A3] outline-none text-lg"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//       </div>

//       {/* Submit */}
//       <button
//         type="submit"
//         className="bg-[#1250A3] hover:bg-[#0f3d80] text-white font-bold py-3 rounded-md text-lg transition"
//         disabled={loading}
//       >
//         {loading ? "Logging in..." : "Login"}
//       </button>
//     </form>
//   </div>
//       </section>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import register from "../../assets/register.jpg";
import main from "../../assets/main.jpg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const role = userDoc.data().role;
        if (role === "admin") navigate("/admin");
        else if (role === "staff") navigate("/staff");
        else navigate("/student");
      } else {
        setError("No user role found. Please contact admin.");
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Forgot password
  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email first.");
      return;
    }
    try {
      setError("");
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent. Check your inbox.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mt-5 flex text-amber-50 bg-[#FCFCFC] w-full gap-px">
      {/* Left Section with image and text */}
      <section className="relative inline-block">
        <img src={register} alt="" className="h-138.5 w-190 z-0" />
        <p className="absolute top-2 left-1/2 -translate-x-1/2 -ml-35 text-3xl font-bold pt-20">
          Welcome Back
        </p>
        <div className="absolute top-32 left-1/2 -translate-x-1/2 -ml-35 flex items-center space-x-4 flex-col gap-3">
          <img src={main} alt="" className="w-30 rounded-b-full pt-15" />
          <p className="text-xl font-bold">Campus Connect</p>
          <p className="text-xl font-bold max-w-2xl ml-18 pt-10">
            "Your voice matters—login and continue making an Impact"
          </p>
        </div>
      </section>

      {/* Right Section with form */}
      <section className="text-black pt-13 flex flex-col gap-5">
        <div className="bg-white rounded-2xl p-10 w-[400px] flex flex-col gap-6">
          <h2 className="font-bold text-4xl text-center text-[#1250A3]">Login</h2>
          {error && <p className="text-red-600 text-center">{error}</p>}
          {message && <p className="text-green-600 text-center">{message}</p>}

          <form onSubmit={submitForm} className="flex flex-col gap-6">
            {/* Email */}
            <div className="flex flex-col">
              <label className="font-semibold text-lg">Email:</label>
              <input
                type="email"
                className="border border-gray-300 w-full px-4 py-3 mt-2 rounded-md focus:ring-2 focus:ring-[#1250A3] outline-none text-lg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col">
              <label className="font-semibold text-lg">Password:</label>
              <input
                type="password"
                className="border border-gray-300 w-full px-4 py-3 mt-2 rounded-md focus:ring-2 focus:ring-[#1250A3] outline-none text-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-[#1250A3] hover:bg-[#0f3d80] text-white font-bold py-3 rounded-md text-lg transition"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Forgot Password */}
          <p className="text-center mt-4">
            <button
              onClick={handleForgotPassword}
              type="button"
              className="text-[#1250A3] hover:underline font-medium"
            >
              Forgot Password?
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}
