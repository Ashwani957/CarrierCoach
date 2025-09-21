import React from "react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import { FileText, GraduationCap, GraduationCapIcon, LayoutDashboard, PenBox, StarIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "../public/logo.png";
 

import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger} from "../components/ui/dropdown-menu"
import checkUser from "../lib/CheckUser"
 
const Headers = async() => {
  await checkUser(); 
  return (
    <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between ">
        <Link href="/">
          <Image
            src={logo}
            alt="Sesai Logo"
            width={200}
            height={60}
            className="h-12 py-1 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          <SignedIn>
            <Link href={"/dashboard"}>
              <Button variant="outline">
                {/* to show the dashboard layout we use the dashboard Icon */}
                <LayoutDashboard className="h-4 w-4" />
                Industry Insights
              </Button>
            </Link>

          {/* dropdown  */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild> 
              <Button>
                {/* to show the dashboard layout we use the dashboard Icon */}
                <StarIcon className="h-4 w-4" />
                 GrowthTools
              </Button>
              </DropdownMenuTrigger>
  <DropdownMenuContent>
     
    <DropdownMenuItem>
        <Link href={"/resume"}  className="flex items-center gap-2">
        <FileText className="h-4 w-4 ">
        </FileText>
         <span>Build Resume </span>
        </Link>
    </DropdownMenuItem>

     <DropdownMenuItem>
        <Link href={"/ai-cover-letter"}  className="flex items-center gap-2">
        <PenBox className="h-4 w-4"/>
         
            <span>Ai-CoverLetter </span>
        </Link>
    </DropdownMenuItem>
     <DropdownMenuItem>
        <Link href={"/interview"}  className="flex items-center gap-2">
        <GraduationCapIcon/>
            <span className="text-white">Intervie Pre </span>
        </Link>
    </DropdownMenuItem>
    
 
  </DropdownMenuContent>
</DropdownMenu>
 </SignedIn>
     
     <SignedOut>
        <SignInButton>
            <Button>Sign In</Button>
        </SignInButton>
       
        </SignedOut>
            <SignedIn>
        <UserButton 
        appearance={{
            elements:{
                avatarBox:"w-10 h-10",
                userButtonPopoverCard:"shadow-xl",
                userPreviewMainIdentifier:"font-semibold"
            }
        }}
        afterSignOutUrl="/"
        />
            </SignedIn>


        </div>
      </nav>

    </header>
  );
};

export default Headers;
