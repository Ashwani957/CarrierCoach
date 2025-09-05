import React from 'react'
import Link from 'next/link';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
const Lastdiv = () => {

  
  return (
<section className="w-full">
<div className="mx-auto py-24 gradient rounded-lg">
    <div className="flex flex-col items-center justify-center space-y-4 text-center max-w-3xl mx-auto">
<h2 className="text-3xl font-bold tracking-tighter  text-black sm:text-4xl md:text-5xl">
    Ready to accerlate your carrier
</h2>
<p className="mx-auto max-w-[600px]  text-gray-500 md:text-xl">
 Join thoursands of professional who are advancing their carrers with AI-powered guidance

</p>

<Link href="/dashboard" passHref>
<Button 
size="lg"
variant="outline"
className="h-11 mt-5 animate-bounce">
Start your Journey Today <ArrowRight className="ml-2 h-4 w-4"></ArrowRight>
</Button>

</Link>

    </div>
</div>

</section>
  )
}

export default Lastdiv
