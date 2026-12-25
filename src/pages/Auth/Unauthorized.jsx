import { useNavigate } from "react-router";

function Unauthorized() {
  const navigate = useNavigate();
  return (
    <>
      <h1>403</h1>
      <h2>Access Denied</h2>
      <p>You do not have permission to access this page</p>
      <button onClick={() => navigate("/")}>Go To Home</button>
    </>
  );
}
export default Unauthorized;
