import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(MotionPathPlugin, useGSAP, DrawSVGPlugin, Flip, MorphSVGPlugin, Physics2DPlugin, ScrollToPlugin, ScrollTrigger, SplitText);
// A barra de endereço do celular muda a altura da tela; isso não deve recalcular os trechos fixados.
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOVE = "(prefers-reduced-motion: no-preference)";
export { Flip, gsap, ScrollTrigger, SplitText, useGSAP };
