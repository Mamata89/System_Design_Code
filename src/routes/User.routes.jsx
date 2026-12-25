import { lazy, Suspense } from "react";
import UserAdd from "../pages/User/UserAdd";
import UserDelete from "../pages/User/UserDelete";
import UserUpdate from "../pages/User/UserUpdate";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import SuspenseLoader from "../components/SuspenseLoader";
// import UserList from "../pages/User/UserList";
const UserList = lazy(() => import("../pages/User/UserList"));

const UserRoutes = [
  { path: "/user-add", element: <UserAdd /> },
  { path: "/user-delete", element: <UserDelete /> },
  { path: "/user-update", element: <UserUpdate /> },
  {
    path: "/user-list",
    element: (
      <ProtectedRoute>
        <Suspense fallback={<SuspenseLoader />}>
          <UserList />
        </Suspense>
      </ProtectedRoute>
    ),
  },
];

export default UserRoutes;
