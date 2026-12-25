import { Link } from "react-router";

const Header = () => {
  return (
    <>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <Link to="/">My logo</Link>
        <ul
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            listStyle: "none",
          }}
        >
          <li>
            <Link to="/user-add">Add User</Link>
          </li>
          <li>
            <Link to="/user-list">List User</Link>
          </li>
          <li>
            <Link to="/user-update">Edit User</Link>
          </li>
          <li>
            <Link to="/user-delete">Delete User</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
          <li>
            <Link to="/signup">SignUp</Link>
          </li>
        </ul>
      </div>
    </>
  );
};
export default Header;
