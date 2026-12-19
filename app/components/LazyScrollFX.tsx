"use client";

import dynamic from "next/dynamic";

// Loaded after the page is interactive, so the animation libraries don't block first paint
const ScrollFX = dynamic(() => import("./ScrollFX"), { ssr: false });

export default ScrollFX;
