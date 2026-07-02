import EduSVG from "../EduSVG"
import { svgNamesData } from "@/lib/data"

export const EduBrand = () => {
    return(
        <div className="flex items-center justify-center gap-[120px]">
            {svgNamesData.map((i, id) => (
                <EduSVG key={id} name={i.name as any} />
            ))}
        </div>
    )
}