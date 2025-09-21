"use client"
import React from 'react'
import {useState,useEffect} from 'react'
import {useForm} from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import {entrySchema} from "../../../lib/schema"
import {Card,CardHeader,CardTitle,CardDescription,CardContent,CardFooter} from "../../../../components/ui/card"
import {Button} from "../../../../components/ui/button"
import {PlusCircle} from 'lucide-react'
import {Input} from "../../../../components/ui/input"
import {Textarea} from "../../../../components/ui/textarea"
import {Loader2,Sparkles,X} from "lucide-react"

import useFetch from "../../../../hooks/use-fetch"
import  {improveWithAI} from "../../../../actions/resume"
import { toast } from 'sonner'
import {parse,format} from "date-fns"



// Here we make the function that formate the date 

// convert the date into human readable format like 2025-09--->2025-sep
const formatDisplayDate=(dateString)=>{
    if(!dateString) return "";
    const date=parse(dateString,"yyyy-MM",new Date());
    return format(date,"MMM yyyy");
}

 

const EntryForm = ({type,onChange,entries}) => {
  // It is a type of loader 
    const [isAdding,setIsAdding]=useState(false)
    console.log("entry-form here",entries)
      
    const {
        register,
        handleSubmit:handleValidation, 
        formState:{errors},
        reset,
        watch,
        setValue, // j\used to set the fields 
    }=useForm({
        resolver:zodResolver(entrySchema),
        defaultValues:{
            title:"",
            organization:"",
            startDate:"",
            endDate:"",
            description:"",
            current:false,
        },
    });

const current=watch("current")

// Improve with ai 

const {
    loading:isImproving , 
    fn:improveWithAIFn,
    data:improvedContent,
    error:improveError,
    }=useFetch(improveWithAI)


    // Delete the experiences 

 const handleDelete=(index)=>{
        // It will create the new array having all the element expect index elemenent 
        const newEntries=entries.filter((_,i)=>i!==index);
        onChange(newEntries)
    } 


    //  handleAdd are used for handle entry 
    // we wrap the function in the handlevalidation so that data that will be submit are first validate 
const handleAdd=handleValidation((data)=>{
 const formattedEntry={
    ...data,
    startDate:formatDisplayDate(data.startDate),
    // endDate is only provide when we did not select the current 
    endDate:data.current?"":formatDisplayDate(data.endDate),
 };
//  Here we convert the all entries into the array 
 onChange([...entries,formattedEntry]);
 reset();
 setIsAdding(false);
//  after addittion we need to render all this fields 
});

useEffect(()=>{
    if(improvedContent && !isImproving){
        setValue("description",improvedContent);
        toast.success("Description improved Successfully")
    }

    if(improveError){
        toast.error(improveError.message|| "Failed to improve description ")
    }
},[improvedContent,improveError,isImproving]); 

// Imporve the Description with AI
const handleImproveDescription=async()=>{
const description=watch('description');
if(!description){
    toast.error("Please enter a description first ");
    return ; 
}

await improveWithAIFn({
    current:description,
    type:type.toLowerCase(), // "experience","education", or "Project "
})
}

  return (
     <div className="space-y-4">
 {/* handle entry  */}

        <div className="space-y-4">
           {
            entries.map((item,index)=>{
                return (
            <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {item.title}@{item.organization}
                </CardTitle>  
                <Button
                    variant="outline"
                    size="icon"
                    type="button"
                    onClick={()=>handleDelete(index)}
                >
                    <X className="h-4 w-4"/>
                    </Button> 
           
          </CardHeader>
          <CardContent>
           <p className="text-sm text-muted-foreground">
                { // item.current means item contain something this current will be like a watchman how say something is present inside the item or not 
                    item.current ?`${item.startDate}- Present`:`${item.startDate}-${item.endDate}`
                }
           </p>

           {/* Here we show the descripiton of the project something like this  */}
           <p className="mt-2 text-sm whitespace-pre-wrap">
            {item.description}
           </p>
          </CardContent>


         </Card>
        )
            })
           } 
        </div>


{/* This is a form that in which we fill our details like job title , description etc */}
        {
            isAdding && (
                <Card>
                <CardHeader>
                    <CardTitle>Add {type}</CardTitle>
                    </CardHeader>
               <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Input
                  placeholder="Title/Position"
                  {...register("title")}
                  error={errors.title}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Input
                  placeholder="Organization/Company"
                  {...register("organization")}
                  error={errors.organization}
                />
                {errors.organization && (
                  <p className="text-sm text-red-500">
                    {errors.organization.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Input
                  type="month"
                  {...register("startDate")}
                  error={errors.startDate}
                />
                {errors.startDate && (
                  <p className="text-sm text-red-500">
                    {errors.startDate.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Input
                  type="month"
                  {...register("endDate")}
                  disabled={current}
                  error={errors.endDate}
                />
                {errors.endDate && (
                  <p className="text-sm text-red-500">
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="current"
                {...register("current")}
                onChange={(e) => {
                  setValue("current", e.target.checked);
                  if (e.target.checked) {
                    setValue("endDate", "");
                  }
                }}
              />
              <label htmlFor="current">Current {type}</label>
            </div>

            <div className="space-y-2">
              <Textarea
                placeholder={`Description of your ${type.toLowerCase()}`}
                className="h-32"
                {...register("description")}
                error={errors.description}
              />
              {errors.description && (
                <p className="text-sm text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleImproveDescription}
              disabled={isImproving || !watch("description")}
            >
              {isImproving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Improving...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Improve with AI
                </>
              )}
            </Button>
          </CardContent>

                <CardFooter className="flex justify-end space-x-2">
                    <Button type="button"
                    variant="outline"
                    onClick={()=>{
                        reset();
                        setIsAdding(false);
                    }}
                    >Cancel
                    </Button>

                    <Button type="button" onClick={handleAdd}>
                        <PlusCircle className="h-4 w-4 mr-2"/>
                        Add Entry
                    </Button>
                </CardFooter>
              </Card>
            )
        }





        {/* When isAdding is true then we display this form  */}
        {
            !isAdding && (
                <Button 
                className="w-full"
                variant="outline"
                onClick={()=>setIsAdding(true)}
                >
            <PlusCircle className="h-4 w-4 mr-2"/>
                Add  {type}
                </Button>
            )
        }
      
    </div>
  )
}

export default EntryForm; 