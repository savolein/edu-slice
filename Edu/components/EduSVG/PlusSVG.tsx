import * as React from "react"
import { SVGProps } from "react"
const PlusSVG = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={26}
        height={26}
        fill="none"
        {...props}
    >
        <path fill="#000" d="M12 0h2v26h-2z" />
        <path fill="#000" d="M0 14v-2h26v2z" />
    </svg>
)
export default PlusSVG
