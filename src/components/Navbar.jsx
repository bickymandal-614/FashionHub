import { Input } from "@mantine/core";
import React from "react";
import { LuShoppingCart } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";


const Navbar = () => {
  return (
    <>
      <nav className="bg-black text-white px-14 py-5">
        <div className="flex gap-10 justify-end text-gray-300 mb-7">
          <p>Contact Us</p>
          <p>FAQ</p>
          <p>Support</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex  items-center gap-8">
            <h1 className="text-xl font-bold italic">Logo</h1>
            <div className="flex gap-5 text-gray-300">
              <p>Home</p>
              <p>Products</p>
              <p>Customize</p>
              <p>About</p>
            </div>
          </div>
          <div className="flex items-center gap-5 mr-12">
            <Input 
            leftSection={<IoSearch />}
            classNames={{
                input: "bg-black outline-none"
            }}
            placeholder="Search products..." />
            <LuShoppingCart />
            <FaRegUser />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
