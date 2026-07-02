"use client"

import React, { useState } from "react"
import EduSVG from "../EduSVG"
import { cn } from "@/lib/utils"

interface EduQuestionProps{
    title?: string;
    description?: string;
}
export const EduQuestion = ({
    title,
    description
}: EduQuestionProps) => {
    const [Expanded, setExpanded] = useState(false)

    return(
        <>
            {!Expanded ? (
                <div 
                    className={cn(
                        "w-[650px] rounded-[20px]",
                        "flex justify-between",
                        "p-[30px]",
                        "border-2 border-black shadow-[4px_4px_4px_0px_rgba(0,0,0,0.100)] shadow-black cursor-pointer"
                    )}
                    onClick={() => setExpanded(true)}
                >
                    <h1 className={cn(
                        "font-poppins font-medium",
                        "text-[28px]",
                        "leading-none tracking-normal"
                    )}>
                        {title}
                    </h1>

                    <EduSVG name="plus" />
                </div>
            ) : (
                <div className={cn(
                    "w-[650px] rounded-[20px]",
                    "flex flex-col justify-between",
                    "gap-[20px] p-[30px] ",
                    "border-2 border-black shadow-[4px_4px_4px_0px_rgba(0,0,0,0.100)] shadow-black"
                )}>
                    <div 
                        className="flex items-center justify-between cursor-pointer" 
                        onClick={() => setExpanded(false)}
                    >
                        <h1 className={cn(
                            "font-poppins font-medium",
                            "text-[28px]",
                            "leading-none tracking-normal"
                        )}>
                            {title}
                        </h1>

                        <EduSVG name="minus" />
                    </div>

                    <p className={cn(
                        "font-poppins font-medium",
                        "text-[20px]",
                        "leading-none tracking-normal"
                    )}>
                        {description}
                    </p>
                </div>
            )}
        </>
    )
}