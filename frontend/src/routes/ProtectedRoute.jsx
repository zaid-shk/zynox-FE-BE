import { Navigate, Outlet } from "react-router";
import { useEffect, useState } from "react";
import meApi from "../api/Me";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slices/authSlices";

const ProtectedRoute = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        const user = await meApi();
        dispatch(setUser(user));
        setAuthenticated(true);
      } catch (error) {
        localStorage.removeItem("token");
        setAuthenticated(false);
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;