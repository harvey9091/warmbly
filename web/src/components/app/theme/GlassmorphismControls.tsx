import { CheckIcon } from "lucide-react";
import { useAppStore } from "@/stores";
import {
    GLASS_BLUR_MAX,
    GLASS_BLUR_MIN,
    GLASS_TRANSPARENCY_MAX,
    GLASS_TRANSPARENCY_MIN,
} from "@/stores/slices/uiSlice";
import { cn } from "@/lib/utils";

const BACKDROPS: { id: "bg1" | "bg2"; label: string; src: string }[] = [
    { id: "bg1", label: "Background 1", src: "/backdrops/bg1.png" },
    { id: "bg2", label: "Background 2", src: "/backdrops/bg2.png" },
];

export function GlassmorphismControls({ className }: { className?: string }) {
    const glassmorphismEnabled = useAppStore((s) => s.glassmorphismEnabled);
    const setGlassmorphismEnabled = useAppStore((s) => s.setGlassmorphismEnabled);
    const glassBackground = useAppStore((s) => s.glassBackground);
    const setGlassBackground = useAppStore((s) => s.setGlassBackground);
    const glassBlurLevel = useAppStore((s) => s.glassBlurLevel);
    const setGlassBlurLevel = useAppStore((s) => s.setGlassBlurLevel);
    const glassTransparency = useAppStore((s) => s.glassTransparency);
    const setGlassTransparency = useAppStore((s) => s.setGlassTransparency);

    return (
        <div className={cn("space-y-4 max-w-[600px]", className)}>
            <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 px-3 py-2.5">
                <div className="min-w-0">
                    <div className="text-[13px] font-medium text-slate-900">Glassmorphism</div>
                    <div className="text-[12px] text-slate-500">
                        Apply translucent frosted glass surfaces across the app over a backdrop image.
                    </div>
                </div>
                <button
                    type="button"
                    role="switch"
                    aria-checked={glassmorphismEnabled}
                    aria-label="Toggle Glassmorphism"
                    onClick={() => setGlassmorphismEnabled(!glassmorphismEnabled)}
                    className={cn(
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2",
                        glassmorphismEnabled ? "bg-sky-600" : "bg-slate-200",
                    )}
                >
                    <span
                        className={cn(
                            "inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform",
                            glassmorphismEnabled ? "translate-x-6" : "translate-x-1",
                        )}
                    />
                </button>
            </div>

            {glassmorphismEnabled && (
                <div className="space-y-4 rounded-lg border border-slate-200 p-4">
                    <div>
                        <div className="text-xs font-medium text-slate-700 mb-2">Background Image</div>
                        <div className="grid grid-cols-2 gap-2.5">
                            {BACKDROPS.map((bg) => {
                                const selected = glassBackground === bg.id;
                                return (
                                    <button
                                        key={bg.id}
                                        type="button"
                                        aria-pressed={selected}
                                        onClick={() => setGlassBackground(bg.id)}
                                        className={cn(
                                            "relative rounded-lg overflow-hidden border text-left cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
                                            selected
                                                ? "border-sky-500 ring-2 ring-sky-500/20"
                                                : "border-slate-200 hover:border-slate-300",
                                        )}
                                    >
                                        <img
                                            src={bg.src}
                                            alt={bg.label}
                                            className="w-full h-20 object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                                        <div className="absolute bottom-0 inset-x-0 px-2.5 py-1.5 flex items-center justify-between text-white">
                                            <span className="text-xs font-medium">{bg.label}</span>
                                            {selected && (
                                                <span className="inline-flex size-4 items-center justify-center rounded-full bg-sky-500 text-white">
                                                    <CheckIcon className="size-2.5" strokeWidth={3} />
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                            <label htmlFor="glass-blur-slider">Backdrop Blur Level</label>
                            <span className="tabular-nums text-slate-500">{glassBlurLevel}px</span>
                        </div>
                        <input
                            id="glass-blur-slider"
                            type="range"
                            min={GLASS_BLUR_MIN}
                            max={GLASS_BLUR_MAX}
                            step={1}
                            value={glassBlurLevel}
                            onChange={(e) => setGlassBlurLevel(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                        />
                        <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                            <span>Subtle</span>
                            <span>Strong</span>
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                            <label htmlFor="glass-transparency-slider">Transparency Level</label>
                            <span className="tabular-nums text-slate-500">{glassTransparency}%</span>
                        </div>
                        <input
                            id="glass-transparency-slider"
                            type="range"
                            min={GLASS_TRANSPARENCY_MIN}
                            max={GLASS_TRANSPARENCY_MAX}
                            step={1}
                            value={glassTransparency}
                            onChange={(e) => setGlassTransparency(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                        />
                        <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                            <span>Opaque</span>
                            <span>Transparent</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
