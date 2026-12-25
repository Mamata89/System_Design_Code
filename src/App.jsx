import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Products from "./components/Products";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router";
import AuthRoutes from "./routes/Auth.routes";
import UserRoutes from "./routes/User.routes";
import OtherRoutes from "./routes/Other.routes";

function App() {
  const allRoutes = [...AuthRoutes, ...UserRoutes, ...OtherRoutes];

  return (
    <Products />
    // <BrowserRouter>
    //   <Header />
    //   <Routes>
    //     {/* {allRoutes.map((item, index) => (
    //       <Route key={index} {...item} />
    //     ))} */}
    //     {allRoutes.map((item, index) => (
    //       <Route key={index} {...item} />
    //     ))}
    //   </Routes>
    // </BrowserRouter>
  );
}

export default App;
