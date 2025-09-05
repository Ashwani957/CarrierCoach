// import { Button } from "@/components/ui/button";
import Image from "next/image";
import HeroSection from "../components/HeroSection";
import { CardContent } from "../components/ui/card";
// import { Card } from "../../components/ui/card";
 
import AnotherSection from "../components/AnotherSection";
import Link from "next/link"; 
import ProbabilitySection from "../components/ProbabilitySection";
import FeaturesSection from "../components/FeaturesSection";
import UserSay from "../components/UserSay";
import FAQ from "../components/FAQ";
import Lastdiv from "../components/Lastdiv";
 
export default function Home() {
  return (
    <>
    <div className="grid-background"></div>
{/* HeroSection */}
    <HeroSection/>
{/* Another Section */}
 <AnotherSection/>
 {/* Probability Section  */}
<ProbabilitySection/>
{/* feature section  */}
<FeaturesSection/>
{/* UserSay-Testonomial */}
<UserSay/>
 {/* Frequently asked question  */}
 <FAQ/>
    {/* Last div */}
     <Lastdiv/>
     </>
  );
}
