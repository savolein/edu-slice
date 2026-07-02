import * as React from "react"
import { SVGProps } from "react"
const MinusSVG = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={26}
        height={2}
        fill="none"
        {...props}
    >
        <path fill="#000" d="M0 2V0h26v2z" />
    </svg>
)
export default MinusSVG
