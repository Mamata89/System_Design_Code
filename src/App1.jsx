import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Products from "./components/Products";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import UserList from "./pages/User/UserList";
import UserUpdate from "./pages/User/UserUpdate";
import UserDelete from "./pages/User/UserDelete";
import UserAdd from "./pages/User/UserAdd";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Products /> */}

      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/user-add" element={<UserAdd />} />
          <Route path="/user-list" element={<UserList />} />
          <Route path="/user-update" element={<UserUpdate />} />
          <Route path="/user-delete" element={<UserDelete />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
