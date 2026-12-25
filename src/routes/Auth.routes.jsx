import Login from "../pages/Auth/Login";
import SignUp from "../pages/Auth/SignUp";

const AuthRoutes = [
  { path: "login", element: <Login /> },
  { path: "sign-up", element: <SignUp /> },
];

export default AuthRoutes;
