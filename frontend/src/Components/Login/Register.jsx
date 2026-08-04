// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { auth, db } from "../../firebase";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";

// export default function Register() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [department, setDepartment] = useState("");
//   const [regNumber, setRegNumber] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const userCredential = await createUserWithEmailAndPassword(
//         auth,
//         email,
//         password
//       );
//       const user = userCredential.user;

//       // Save user details in Firestore
//       await setDoc(doc(db, "users", user.uid), {
//         email: user.email,
//         role: role,
//         department: department,
//         regNumber: regNumber,
//       });

//       alert("User registered successfully!");
//       navigate("/login");
//     } catch (err) {
//       setError(err.message);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Register</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleRegister}>
//         {/* Email */}
//         <div className="mb-3">
//           <label>Email</label>
//           <input
//             type="email"
//             className="form-control"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         {/* Password */}
//         <div className="mb-3">
//           <label>Password</label>
//           <input
//             type="password"
//             className="form-control"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         {/* Department (Dropdown) */}
//         <div className="mb-3">
//           <label>Department</label>
//           <select
//             className="form-control"
//             value={department}
//             onChange={(e) => setDepartment(e.target.value)}
//             required
//           >
//             <option value="">-- Select Department --</option>
//             <option value="Computer Science">Computer Science</option>
//             <option value="Information Technology">Information Technology</option>
//             <option value="Electronics">Electronics</option>
//             <option value="Electrical">Electrical</option>
//             <option value="Mechanical">Mechanical</option>
//             <option value="Civil">Civil</option>
//             <option value="Biotechnology">Biotechnology</option>
//           </select>
//         </div>

//         {/* Registration Number */}
//         <div className="mb-3">
//           <label>Registration Number</label>
//           <input
//             type="text"
//             className="form-control"
//             value={regNumber}
//             onChange={(e) => setRegNumber(e.target.value)}
//             placeholder="e.g. 21CS001"
//             required
//           />
//         </div>

//         {/* Role */}
//         <div className="mb-3">
//           <label>Role</label>
//           <select
//             className="form-control"
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//           >
//             <option value="student">Student</option>
//             <option value="staff">Staff</option>
//             <option value="admin">Admin</option>
//           </select>
//         </div>

//         {/* Submit */}
//         <button className="btn btn-primary" type="submit" disabled={loading}>
//           {loading ? "Registering..." : "Register"}
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import register from '../../assets/register.jpg'
import main from '../../assets/main.jpg'

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [department, setDepartment] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Save user details in Firestore
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: role,
        department: department,
        regNumber: regNumber,
      });

      alert("User registered successfully!");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div className=" mt-5 flex text-amber-50 bg-[#FCFCFC] w-full gap-px">
      <section className="relative inline-block">
           <img src={register} alt="" className="h-138.5 w-190 z-0" />
            <p className="absolute top-2 left-1/2 -translate-x-1/2 -ml-35 text-3xl font-bold  pt-20">
             Welcome To
            </p>
            <div className="absolute top-32 left-1/2 -translate-x-1/2 -ml-35 flex items-center space-x-4 flex-col gap-3">
                  <img
                     src={main}
                     alt=""
                     className="w-30 rounded-b-full pt-15"/>
                   <p className="text-xl font-bold ">Campus Connect</p>
                   <p className="text-xl font-bold max-w-2xl ml-18 pt-10 ">"Tired of campus issues going unheard? Register now and make your voice count"</p>
             </div> 
       </section>

      <section className="text-black pt-13 flex flex-col gap-5">
      <h2 className="font-bold text-2xl">Create Your Account</h2>   
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form  >
        {/* Email */}
        <div className="mb-3 flex flex-col">
          <label className="font-medium">Email:  </label>
          <input
            type="email"
            className="form-control border-1 w-80 mt-3 rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required

          />
        </div>

        {/* Password */}
        <div className="mb-3 flex flex-col">
          <label className="font-medium">Password:  </label>
          <input
            type="password"
            className="form-control border-1 w-80 mt-3 rounded-md"
            // value={password}
            // onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Department (Dropdown) */}
        <div className="mb-3">
          <label className="font-medium">Department:   </label>
          <select
            
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border-1 rounded-md"
            required
          >
            <option value="">-- Select Department --</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics</option>
            <option value="Electrical">Electrical</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
            <option value="Biotechnology">Biotechnology</option>
          </select>
        </div>

        {/* Registration Number */}
        <div className="mb-3 flex flex-col">
          <label className="font-medium">Registration Number:  </label>
          <input
            type="text"
            className="form-control border-1 w-80 mt-3 rounded-md"
            value={regNumber}
            onChange={(e) => setRegNumber(e.target.value)}
            placeholder="e.g. 21CS001"
            required
          />
        </div>

        {/* Role */}
        <div className="mb-3">
          <label className="font-medium">Role:  </label>
          <select
            className="form-control border-1 "
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Submit */}
        <button className="btn btn-primary bg-[#1250A3] h-10 w-25 text-amber-50 font-bold mt-5" type="submit" >
          {loading ? "Registering..." : "Register"} Submit
        </button>
      </form>
      </section>
    </div>
  );
}