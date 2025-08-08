// src/components/Layout.js
import React from "react";
import Navbar from "./component/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./component/Footer";

const Layout = ({location,getLocation,openDropdown,setOpenDropdown}) => {
  return (
    <>
      <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}/>
      <main className=""> {/* Adjust padding as needed */}
        <Outlet />
      </main>
      <Footer/>
    </>
  );
};

export default Layout;
