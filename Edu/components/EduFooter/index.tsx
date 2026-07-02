import Image from "next/image"
import { cn } from "@/lib/utils"
import { footersData } from "@/lib/data"

export const EduFooter = () => {

    return (
        <div className={cn(
            "flex flex-col",
            "gap-[60px]"
        )}>
            <div className={cn(
                "flex justify-between",
                "px-[40px]"
            )}>
                {/* Brand & Description */}
                <div className={cn(
                    "flex flex-col",
                    "w-[476px] gap-[25px]"
                )}>
                    <Image
                        src={"/asset/EduCamp-logo.webp"}
                        alt="EduCamp Logo"
                        width={248}
                        height={54}
                        quality={100}
                        className="object-cover"
                    />
                    <p className={cn(
                        "font-poppins",
                        "text-[28px]",
                        "leading-none tracking-normal"
                    )}>
                        Lorem ipsum dolor sit amet, 
                        consectetur adipiscing elit, 
                        sed do eiusmod tempor incididunt ut labore et dolore magna.
                    </p>
                </div>

                {/* Links */}
                {footersData.map((section, idx) => (
                    <div key={idx} className={cn(
                        "flex flex-col",
                        "gap-[25px] px-[20px]"
                    )}>
                        <h1 className={cn(
                            "font-poppins font-medium",
                            "text-[36px]",
                            "leading-none tracking-normal"
                        )}>
                            {section.title}
                        </h1>
                        <div className={cn(
                            "flex flex-col",
                            "gap-[5px]"
                        )}>
                            {section.items.map((item, i) => (
                                <h2 key={i} className={cn(
                                    "font-poppins",
                                    "text-[24px]",
                                    "leading-none tracking-normal"
                                )}>
                                    {item}
                                </h2>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Copyright */}
            <div className={cn(
                "flex items-center justify-center",
                "bg-primary",
                "py-[10px]"
            )}>
                <p className={cn(
                    "font-poppins font-medium",
                    "text-[16px] text-white"
                )}>
                    © 2026 Todora Websmith. All Rights Reserved.
                </p>
            </div>
        </div>
    )
}