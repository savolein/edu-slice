import Image from "next/image"
import EduSVG from "../EduSVG"
import { cn } from "@/lib/utils";

interface EduStudentProps{
    image?: string;
    name?: string;
    job?: string;
    description?: string;
    date?: string;
    rating?: number;
}
export const EduStudent = ({
    image,
    name,
    job,
    description,
    date,
    rating = 0
}: EduStudentProps) => {
    return(
        <div className={cn(
            "w-[650px] rounded-[20px]",
            "flex flex-col",
            "gap-[30px] p-[30px]",
            "border-2 border-black shadow-[4px_4px_4px_0px_rgba(0,0,0,0.100)] shadow-black"
        )}>
            <div className="flex items-center gap-[20px]">
                {image && (
                    <Image
                        src={image}
                        alt={name || ""}
                        width={85}
                        height={85}
                        className="rounded-full object-cover"
                    />
                )}

                <div className="flex flex-col gap-[6px]">
                    <h1 className={cn(
                        "font-poppins font-medium",
                        "text-[28px]",
                        "leading-none tracking-normal"
                    )}>
                        {name}
                    </h1>

                    <h2 className={cn(
                        "font-poppins",
                        "text-[24px] text-edu-grey",
                        "leading-none tracking-normal"
                    )}>
                        {job}
                    </h2>
                </div>
            </div>

            <p className={cn(
                "font-poppins font-medium",
                "text-[28px]",
                "leading-none tracking-normal"
            )}>
                {description}
            </p>

            <div className="flex justify-between">
                <h1 className={cn(
                    "font-poppins",
                    "text-[24px] text-edu-grey",
                    "leading-none tracking-normal"
                )}>
                    {date}
                </h1>

                <div className="flex gap-[4px]">
                    {Array.from({ length: rating }).map((_, i) => (
                        <EduSVG key={i} name="star"/>
                    ))}
                </div>
            </div>
        </div>
    )
}