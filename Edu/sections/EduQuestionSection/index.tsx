import { EduQuestion } from "@/Edu/components/EduQuestion"
import { questionsData } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function EduQuestionSection() {
    return (
        <div className="flex flex-col gap-[56px] mx-auto">
            <h1 className={cn(
                "font-poppins font-semibold",
                "text-[52px] text-center",
                "leading-none tracking-normal"
            )}>
                Frequently Asked Questions
            </h1>
            <div className="grid grid-cols-2 gap-x-[29px] gap-y-[20px] items-start">
                {questionsData.map((q, idx) => (
                    <EduQuestion
                        key={idx}
                        title={q.title}
                        description={q.description}
                    />
                ))}
            </div>
        </div>
    )
}