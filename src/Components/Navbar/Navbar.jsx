import React, { useRef, useState } from "react";
import hp_logo from "../../assets/hp_logo.svg";
import underline from "../../assets/nav_underline.svg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";
const Navbar = () => {
  const [menu, setMenu] = useState("Home");
  const menuRef = useRef();
  const openMenu = () => {
    menuRef.current.style.right = "0";
  };
  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  };
  return (
    <div className="flex justify-between items-center p-[12px]">
      <div className="w-[400px]">
        <h6 className="text-xl text-center font-bold text-gray-600">Yến Nhi</h6>
      </div>
      <div className="flex space-x-8 text-gray-700 font-medium">
        <p className="cursor-pointer hover:text-blue-500 transition">Home</p>
        <p className="cursor-pointer hover:text-blue-500 transition">Bio</p>
        <p className="cursor-pointer hover:text-blue-500 transition">Contact</p>
      </div>
    </div>
  );
};

export default Navbar;
