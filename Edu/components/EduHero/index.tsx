import { EduButton } from "../EduButton";
import { cn } from "@/lib/utils";

export const EduHero = () => {
  return (
    <>
      <div className={cn(
        "flex flex-col items-center justify-center",
        "gap-[40px]"
      )}>
        <h1 className={cn(
          "font-poppins font-semibold",
          "text-black text-[64px] text-center",
          "leading-tight tracking-normal"
        )}>
          More Than Learning <br /> Your Space to Build, Create & Grow
        </h1>

        <EduButton
          text="Try it Now"
          svgName="arrow"
        />
      </div>

      <div className="flex items-center justify-center">
        <p className={cn(
          "w-[729px]",
          "font-poppins",
          "text-[20px] text-center",
          "leading-none tracking-normal"
        )}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna.
        </p>
      </div>
    </>
  );
};
