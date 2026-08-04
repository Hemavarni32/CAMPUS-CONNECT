import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const PrivateRoute = ({ allowedRoles }) => {
  const auth = getAuth();
  const db = getFirestore();
  const user = auth.currentUser;

  const [loading, setLoading] = React.useState(true);
  const [isAllowed, setIsAllowed] = React.useState(false);

  React.useEffect(() => {
    const checkRole = async () => {
      if (!user) {
        setIsAllowed(false);
        setLoading(false);
        return;
      }
      const userDoc = await getDoc(doc(db, "users", user.uid));
      const role = userDoc.exists() ? userDoc.data().role : null;
      setIsAllowed(allowedRoles.includes(role));
      setLoading(false);
    };
    checkRole();
  }, [user, allowedRoles, db]);

  if (loading) return <p className="p-6">Loading...</p>;

  return isAllowed ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;