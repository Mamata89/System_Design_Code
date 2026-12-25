import Unauthorized from "../../pages/Auth/Unauthorized";
import { Navigate } from "react-router";
const ProtectedRoute = ({ children, allowedRules }) => {
  //login from token/localstorage/api
  const user = { login: true, role: "admin" };
  // const user = { login: true, role: "manager" };
  // const user = undefined;

  //401 - not logged in
  if (!user?.login) {
    return <Navigate to="/login" replace />;
  }

  //403- logged in but on permission  => admin cannot go inside ,,,,, mamager can go inside
  if (user?.role !== "admin") {
    return <Unauthorized />;
  }

  return children;
};
export default ProtectedRoute;
