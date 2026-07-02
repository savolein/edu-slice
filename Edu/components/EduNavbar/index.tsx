import Image from "next/image";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { navItemsData } from "@/lib/data";

interface EduNavbarProps{
    name?: string;
    job?: string;
}
export const EduNavbar = ({
    name,
    job
}: EduNavbarProps) => {
    return (
        <div className={cn(
            "fixed flex top-0 left-0 z-9999",
            "w-full",
            "gap-[20px] px-[40px] py-[32px]"
        )}>
            <div className={cn(
                "flex justify-between",
                "w-full bg-white rounded-full",
                "px-[30px] py-[10px]"
            )}>
                <div>
                    <Image
                        src={"/asset/EduCamp-logo.webp"}
                        alt=""
                        width={166}
                        height={36}
                        className="object-cover"
                    />
                </div>

                <div className="flex gap-[20px]">
                    {navItemsData.map((item) => (
                        <Button
                            key={item.label}
                            type="button"
                            variant="link"
                            className={cn(
                                "font-poppins",
                                "text-black text-[20px]",
                                "leading-none tracking-normal"
                            )}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
            </div>

            <div className={cn(
                "flex",
                "rounded-full bg-white w-fit",
                "gap-[10px] px-[6px] py-[2px]"
            )}>
                <div className="flex pr-[30px] gap-[20px]">
                    <Image
                        src={"/asset/profile1.webp"}
                        alt=""
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                    />

                    <div className="py-[6px]">
                        <h1 className={cn(
                            "font-poppins font-medium",
                            "text-[20px] text-black",
                            "leading-none tracking-normal"
                        )}>
                            {name}
                        </h1>
                        <h2 className={cn(
                            "font-poppins",
                            "text-[16px] text-edu-grey",
                            "leading-none tracking-normal"
                        )}>
                            {job}
                        </h2>
                    </div>
                </div>
            </div>
        </div>
    );
};
