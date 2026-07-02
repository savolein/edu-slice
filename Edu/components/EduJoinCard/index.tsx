import Image from "next/image"
import { EduButton } from "../EduButton"
import { cn } from "@/lib/utils"

export const EduJoinCard = () => {
    return(
        <div className={cn(
            "w-full h-[365px] bg-black rounded-[30px]",
            "flex",
            "gap-[101px] px-[20px] py-[16px]"
        )}>
            <div className={cn(
                "w-[793px]",
                "flex flex-col",
                "gap-[25px] py-[33px] pl-[15px]"
            )}>
                <h1 className={cn(
                    "font-poppins font-bold",
                    "text-[48px] text-white",
                    "leading-none tracking-normal"
                )}>
                    Join Free Classes to Strengthen Fundamental Skills
                </h1>

                <p className={cn(
                    "font-poppins",
                    "text-[20px] text-white",
                    "leading-none tracking-normal"
                )}>
                    Our expert mentors have also provided hundreds of free classes that you can learn now.
                </p>

                <EduButton
                    text="Join Our Class Now"
                    className="text-[20px]"
                />
            </div>

            <div className="flex gap-[21px]">
                <Image
                    src={"/asset/kid.webp"}
                    alt=""
                    width={180}
                    height={266}
                    quality={100}
                    className="object-cover rounded-[30px] py-[33px]"
                />

                <div className="flex flex-col gap-[12px]">
                    <Image
                        src={"/asset/Meta.webp"}
                        alt=""
                        width={182}
                        height={160}
                        className="object-cover rounded-[30px]"
                    />

                    <Image
                        src={"/asset/Items.webp"}
                        alt=""
                        width={182}
                        height={160}
                        className="object-cover rounded-[30px]"
                    />
                </div>
            </div>
        </div>
    )
}