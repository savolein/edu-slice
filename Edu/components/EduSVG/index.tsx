"use client";

import React from "react";
import ArrowSVG from "./ArrowSVG";
import MinusSVG from "./MinusSVG";
import NusaWattSVG from "./NusaWatt";
import PlusSVG from "./PlusSVG";
import RoosterSVG from "./RoosterSVG";
import StarSVG from "./StarSVG";
import TroyHackSVG from "./TroyHackSVG";
import VortextSVG from "./VortextSVG";
import YourLensSVG from "./YourLensSVG";

export type EduSVGName =
    | "arrow" | "minus" | "nusawatt" | "plus" | "rooster" | "star" | "troyhack" | "vortext" | "yourlens" ; 

const EduSVGMapper: Record<
    EduSVGName,
    React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
    arrow: ArrowSVG,
    minus: MinusSVG,
    nusawatt: NusaWattSVG,
    plus: PlusSVG,
    rooster: RoosterSVG,
    star: StarSVG,
    troyhack: TroyHackSVG,
    vortext: VortextSVG,
    yourlens: YourLensSVG
};

type EduSVGProps = {
    className?: string;
    name: EduSVGName;
};

const EduSVG = React.forwardRef<SVGSVGElement, EduSVGProps>(
    ({ className = "", name, ...props }, ref) => {
        const SvgComponent = EduSVGMapper[name];
        return <SvgComponent ref={ref} className={className} {...props} />;
    }
);

EduSVG.displayName = "EduSVG";

export default EduSVG;