import React from "react";
import { Button } from "../ui/button";
import EduSVG from "../EduSVG";
import { cn } from "@/lib/utils";

interface EduButtonProps
    extends React.ComponentProps<"button"> {
    text?: string;
    svgName?: string;
    svgPosition?: "left" | "right";
    className?: string;
}

export const EduButton = ({
    text = "Try it Now",
    svgName,
    svgPosition = "right",
    className,
    ...props
}: EduButtonProps) => {
    const defaultClassName = "flex items-center justify-center gap-[20px] w-[236px] h-[66px] pr-[30px] pl-[40px] py-[15px] rounded-full bg-primary border border-black font-poppins font-medium text-[24px] text-white text-center leading-none tracking-normal drop-shadow-[0_2px_0_rgba(0,0,0,1)]";

    const finalClassName = cn(defaultClassName, className);

    const svgElement = svgName ? (
        <EduSVG
            name={svgName as any}
            className="overflow-visible size-[29px]"
        />
    ) : null;

    return (
        <Button
            type="button"
            className={finalClassName}
            {...props}
        >
            {svgPosition === "left" && svgElement}
            {text && (
                <span className="flex items-center justify-center">
                {text}
                </span>
            )}
            {svgPosition === "right" && svgElement}
        </Button>
    );
};