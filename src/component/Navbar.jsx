import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { CgClose } from "react-icons/cg";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
// import { useCart } from '../context/CartContext'
// import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi'

const Navbar = ({ location ,getLocation, openDropdown,setOpenDropdown }) => {
  const {cartItem} = useCart();
  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown);
  }
  return (
    <div className="bg-white py-3 shadow-2xl px-4 md:px-0  w-full z-500">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* logo section */}
        <div className="flex gap-7 items-center">
          <Link to={"/"}>
            <h1 className="font-bold text-3xl">
              <span className="text-[#1A20E1] font-serif">E-</span>shop
            </h1>
          </Link>
          <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
            <MapPin className="text-[#1A20E1]" />
            <span className="font-semibold ">
              {location ? (
                <div className="-space-y-2">
                  <p>{location.country}</p>
                  <p>{location.district}</p>
                </div>
              ) : (
                "Add Address"
              )}
            </span>
            <FaCaretDown onClick={toggleDropdown}/>
          </div>
          {openDropdown ? (
            <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
              <h1 className="font-semibold mb-4 text-xl flex justify-between">
                Change Location{" "}
                <span onClick={toggleDropdown}>
                  <CgClose />
                </span>
              </h1>
              <button
                onClick={getLocation}
                className="bg-[#1A20E1] text-white px-3 py-1 rounded-md cursor-pointer hover:bg-blue-700"
              >
                Detect my location
              </button>
            </div>
          ) : null}
        </div>
        {/* menu section */}
        <nav className="flex gap-7 items-center">
          <ul className="md:flex gap-7 items-center text-xl font-semibold hidden">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "active cursor-pointer"
                    : "text-black cursor-pointer"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive
                    ? "active cursor-pointer"
                    : "text-black cursor-pointer"
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "active cursor-pointer"
                    : "text-black cursor-pointer"
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "active cursor-pointer"
                    : "text-black cursor-pointer"
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
          <Link to={"/cart"} className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-[#1A20E1] px-2 rounded-full absolute -top-3 -right-3 text-white">
              {cartItem.length}
            </span>
          </Link>
          <Link to={"/signin"}>
            <div>
              <button className="bg-[#1A20E1] px-4 py-2 rounded-xl text-white">
                Sign In
              </button>
            </div>
          </Link>
          {/* <div className="hidden md:block">
            <SignedOut>
              <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div> */}
          {/* {openNav ? (
            <HiMenuAlt3
              onClick={() => setOpenNav(false)}
              className="h-7 w-7 md:hidden"
            />
          ) : (
            <HiMenuAlt1
              onClick={() => setOpenNav(true)}
              className="h-7 w-7 md:hidden"
            />
          )} */}
        </nav>
      </div>
      {/* <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} /> */}
    </div>
  );
};

export default Navbar;
