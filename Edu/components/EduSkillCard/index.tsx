import React from "react"
import EduSVG from "../EduSVG"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface EduSkillCardProps {
    image?: string;
    title?: string;
    price?: string;
    rating?: string;
    stock?: string;
}
export const EduSkillCard = ({
    image,
    title,
    price,
    rating,
    stock
}: EduSkillCardProps) => {
    return(
        <div className={cn(
            "w-[396px] bg-white rounded-[20px]",
            "flex flex-col",
            "border-2 border-black shadow-[4px_4px_4px_0px_rgba(0,0,0,0.70)] shadow-black"
        )}>
            {image && (
                <Image
                    src={image}
                    alt={title || ""}
                    width={396}
                    height={240}
                    className="rounded-t-[20px] object-cover"
                />
            )}

            <div className={cn(
                "min-h-fit",
                "flex flex-col",
                "gap-[20px] px-[25px] py-[15px]"
            )}>
                <h1 className={cn(
                    "font-poppins font-semibold",
                    "text-[20px]",
                    "leading-none tracking-normal"
                )}>
                    {title}
                </h1>

                <div className="flex justify-between">
                    <p className={cn(
                        "font-poppins",
                        "text-[16px]",
                        "leading-none tracking-normal"
                    )}>
                        {price}
                    </p>

                    <div className="flex items-center gap-[4px]">
                        <EduSVG name="star" />
                        <h2 className={cn(
                            "font-poppins font-medium",
                            "text-[16px]",
                            "leading-none tracking-normal"
                        )}>
                            {rating}
                        </h2>
                        <p className={cn(
                            "font-poppins font-medium",
                            "text-[14px]",
                            "leading-none tracking-normal"
                        )}>
                            ({stock})
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}