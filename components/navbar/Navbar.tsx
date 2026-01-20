import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
  { path: "/about", text: "About"  },
  { path: "/pricing", text: "Pricing" },
  { path: "/contact", text: "Contact" },
]
export const Navbar = () => {
  return (
    <nav className="flex bg-blue-600 bg-opacity-30 text-white p-2 m-2 rounded gap-3">
      <Link href="/" className="flex items-center gap-1 ">
        <HomeIcon />
        <span>Home</span>
      </Link>
      <div className="flex flex-1"></div>
      {navItems.map((navItem) => (
        <ActiveLink key={navItem.path} {...navItem}/>
      ))}
    </nav>
  );
};
