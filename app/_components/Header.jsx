import { Button } from "@/components/ui/button";
import { LayoutGrid, Search, ShoppingBag, StoreIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const Header = () => {
  return (
    <div className="flex items-center justify-between px-10 p-4 shadow-lg">
      <div className="flex items-center justify-between gap-6">
        {" "}
        <Image
          src={"/logo.png"}
          alt="Logo Image"
          width={"150"}
          height={"150"}
        />
        <DropdownMenu>
          <DropdownMenuTrigger>
            <h2 className="hidden md:flex items-center justify-center gap-2 border rounded-full p-2 px-10 bg-gray-50">
              <LayoutGrid className="h-5 w-5" />
              Category
            </h2>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Browse Categories</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Team</DropdownMenuItem>
            <DropdownMenuItem>Subscription</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="md:flex items-center border rounded-full bg-gray-100 p-2 gap-3 outline-none sm:hidden">
          <Search />
          <input type="text" placeholder="search" className="outline-none" />
        </div>
      </div>
      <div className="flex items-center justify-center">
        <h2 className="flex items-center justify-center gap-2 p-2 px-10">
          <ShoppingBag className="w-5 h-5" />0
        </h2>
        <Button>Login</Button>
      </div>
    </div>
  );
};

export default Header;
