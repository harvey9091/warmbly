import { useEffect } from "react";
import { applyGlassmorphism, clearGlassmorphism } from "@/lib/theme";
import { useAppStore } from "@/stores";
import { SkyChrome } from "./SkyChrome";

export function GlassBackground() {
    const glassmorphismEnabled = useAppStore((state) => state.glassmorphismEnabled);
    const glassBackground = useAppStore((state) => state.glassBackground);
    const glassBlurLevel = useAppStore((state) => state.glassBlurLevel);
    const glassTransparency = useAppStore((state) => state.glassTransparency);

    useEffect(() => {
        applyGlassmorphism({
            enabled: glassmorphismEnabled,
            background: glassBackground,
            blurLevel: glassBlurLevel,
            transparency: glassTransparency,
        });
    }, [glassmorphismEnabled, glassBackground, glassBlurLevel, glassTransparency]);

    useEffect(() => () => clearGlassmorphism(), []);

    if (!glassmorphismEnabled) return <SkyChrome />;

    return (
        <div aria-hidden className="fixed inset-0 z-0 pointer-events-none">
            <div className={glassBackground === "bg2" ? "absolute inset-0 glass-bg-2" : "absolute inset-0 glass-bg-1"} />
            <div className="hidden dark:block absolute inset-0 bg-[#070a12]/48" />
        </div>
    );
}