import Image from "next/image"
import { EduHero } from "@/Edu/components/EduHero"
import { EduBrand } from "@/Edu/components/EduBrand"
import { cn } from "@/lib/utils"

export default function EduHeroSection() {
    return(
        <div className="relative w-full h-screen overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src={"/asset/Hero-bg.webp"}
                    alt=""
                    fill
                    className="object-cover"
                />
            </div>

            <div className={cn(
                "relative z-20 inset-0",
                "flex flex-col",
                "py-[297px] gap-[81px]"
            )}>
                <EduHero/>
                <EduBrand/>
            </div>

            <div className={cn(
                "absolute inset-0 pointer-events-none",
                "bg-gradient-to-b from-[#FFE6E1] to-white opacity-70"
            )}></div>
        </div>
    )
}