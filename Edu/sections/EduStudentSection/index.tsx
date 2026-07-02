import { EduStudent } from "@/Edu/components/EduStudent"
import { cn } from "@/lib/utils"
import { studentsData } from "@/lib/data"

export default function EduStudentSection() {
    return(
        <div className="flex flex-col gap-[66px] mx-auto">
            <h1 className={cn(
                "font-poppins font-semibold",
                "text-[52px] text-center",
                "leading-none tracking-normal"
            )}>
                Our Happy Students
            </h1>

            <div className="grid grid-cols-2 gap-x-[29px] gap-y-[57px] items-start">
                {studentsData.map((st, id) => (
                    <EduStudent
                        key={id}
                        date={st.date}
                        description={st.description}
                        image={st.image}
                        job={st.job}
                        name={st.name}
                        rating={st.rating}
                    />
                ))}
            </div>
        </div>
    )
}