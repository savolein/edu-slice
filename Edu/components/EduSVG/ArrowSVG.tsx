import * as React from "react"
import { SVGProps } from "react"
const ArrowSVG = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={30}
        height={25}
        fill="none"
        viewBox="0 0 29 24"
        {...props}
    >
        <path
            fill="#fff"
            d="M29 12 18.004.703a2.333 2.333 0 0 0-.758-.52 2.281 2.281 0 0 0-1.787 0c-.284.12-.541.297-.758.52a2.405 2.405 0 0 0-.506.778 2.457 2.457 0 0 0 .506 2.616L20.058 9.6H2.335c-.62 0-1.214.253-1.652.703A2.434 2.434 0 0 0 0 12c0 .637.246 1.247.684 1.697.438.45 1.033.703 1.652.703h17.722L14.7 19.904c-.218.222-.39.486-.508.777a2.45 2.45 0 0 0 0 1.838c.117.292.29.556.508.778.438.45 1.032.703 1.651.703.62 0 1.214-.253 1.652-.703L29 12Z"
        />
    </svg>
)
export default ArrowSVG
