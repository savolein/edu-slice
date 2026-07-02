import Image from "next/image";
import EduSVG from "@/Edu/components/EduSVG";
import { EduNavbar } from "@/Edu/components/EduNavbar";
import { EduHero } from "@/Edu/components/EduHero";
import { EduBrand } from "@/Edu/components/EduBrand";
import { EduJoinCard } from "@/Edu/components/EduJoinCard";
import { EduSkillCard } from "@/Edu/components/EduSkillCard";
import { EduQuestion } from "@/Edu/components/EduQuestion";
import { EduStudent } from "@/Edu/components/EduStudent";
import { EduFooter } from "@/Edu/components/EduFooter";
import EduHeroSection from "@/Edu/sections/EduHeroSection";
import EduJoinSection from "@/Edu/sections/EduMainSection";
import EduSkillSection from "@/Edu/sections/EduSkillSection";
import EduQuestionSection from "@/Edu/sections/EduQuestionSection";
import EduStudentSection from "@/Edu/sections/EduStudentSection";

export default function Home() {
  return (
    <div className="flex flex-col pb-[137px] gap-[120px]">
      <EduHeroSection/>
      <EduJoinSection/>
      <EduSkillSection/>
      <EduQuestionSection/>
      <EduStudentSection/>
    </div>
  );
}
