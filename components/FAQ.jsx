import React from 'react'
import {faqs} from "../data/faqs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion"

const FAQ = () => {
  return (
    <div>
       <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
      
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Find answers to common question about our Platform</p>
          </div>
      
          <div className="max-w-6xl mx-auto">
           

     <Accordion
      type="single"
      collapsible
    >      { faqs.map((item,index)=>{
                      return (
                          
                        <AccordionItem key={index} value={`item-${index}`}>
        <AccordionTrigger>{item.question}</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            {item.answer}
          </p>
           
        </AccordionContent>
      </AccordionItem>
                          
                    )
                })
              }
      
                </Accordion>
          </div>
            
        </div>
       </section>
    </div>
  )
}

export default FAQ
