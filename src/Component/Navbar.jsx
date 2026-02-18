import React, { useState } from "react";
import Link from "./Link";
import { Menu } from "lucide-react";
import { X } from 'lucide-react';

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
    const[open , setOpen] = useState(false)
    const Links = navLinks.map((route) => (<Link key={route.id} route={route}></Link>))  
  return (
    <div>
      <nav className=" flex justify-between">
        <span
        onClick={()=>setOpen(!open)}
         className=""
         
         >
         {open ? <X />  : <Menu />}
         <ul className={`bg-black text-white px-10 ml-3 absolute duration-500 ${ open ? "top-12":"-top-50"}`}>
            {Links}
        </ul>   
            
        </span>
        <ul className="flex gap-12">
          {
             Links    
          }
        </ul>
        <button className="btn">Sing in</button>
      </nav>
    </div>
  );
};

export default Navbar;
