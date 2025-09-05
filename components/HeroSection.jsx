"use client"
import { createRouteMatcher } from '@clerk/nextjs/server';
import Link from 'next/link';
import { Button } from './ui/button';
import Image from 'next/image';
import {useRef} from "react"
import {useEffect} from "react"

const HeroSection=()=>{

 const imageref= useRef(null)

// For til the image we use this useEffect 

useEffect(()=>{

  const imageElement=imageref.current; //from Here we will take the current image or div 


  const handleScroll=()=>{
    const scrollPosition=window.scrollY;
    console.log("The value of the scrollPosition is:",scrollPosition)
  
    const scrollThreshold=100; // Adjust this value to control when the image appears
  
    if(scrollPosition>scrollThreshold){
      imageElement.classList.add("scrolled")
    }
    else {
      imageElement.classList.remove("scrolled")
    }

  }
   window.addEventListener("scroll",handleScroll);
   return ()=>{
    window.removeEventListener("scroll",handleScroll);
      }


},[])



    return (
       <section className="w-full pt-36 md:pt-48 pb-10">
    <div className="space-y-6 text-center"> 
      <div className="space-x-6 m-auto">
    <h1 className="text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl   gradient-title">
      Your AI Carrer Coach
      <br/>
      
       Professional Success
    </h1>
<p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">Advance your Carrer with personalized guidance , interview prep, and Ai powered tools for job success</p>
        </div>

{/* for video or demo tags  */}
        <div className="mt-[10px] space-x-4">
          <Link href="#deshobaord">
          {/* <Button size="lg" className="px-8" variant="outline">Get Started </Button> */}
              <Button size="lg" className=" text-white  bg-gray-600 px-8"  variant="outline" >Get Started </Button>

          </Link>

          {/* for Demo video  */}
 <Link href="#demovideo">
          <Button size="lg" className="px-8" variant="outline">Get Started </Button>
          </Link>

        </div>

{/* Image for Hero Section  */}

{/* Here we also provide the functionality for till the image  */}
<div className="hero-image-wrapper mt-5 md:mt-0">
  <div ref={imageref} className="hero-image">
   <Image
   src={"/banner.jpeg"}
   width={1280}
   height={620}
   alt="Hero Image is missing"
   className="rounded-lg shadow-2xl border mx-auto"
   priority={true}
   />
  </div>
</div>

    </div>
     </section>
    )
  
}

export default HeroSection; 