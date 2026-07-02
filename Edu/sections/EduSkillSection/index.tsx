import { EduSkillCard } from "@/Edu/components/EduSkillCard"
import { skillsData } from "@/lib/data"

export default function EduSkillSection() {
    return(
        <div className="flex flex-col px-[60px] gap-[31px]">
            <h1 className="font-poppins font-semibold text-[52px] leading-none tracking-normal">
                Learn New Skills
                <br />
                According to Your Interests
            </h1>

            <div className="flex justify-between">
                {skillsData.map((s, id) => (
                    <EduSkillCard
                        key={id}
                        image={s.image}
                        price={s.price}
                        rating={s.rating}
                        stock={s.stock}
                        title={s.title}
                    />
                ))}
            </div>
        </div>
    )
}