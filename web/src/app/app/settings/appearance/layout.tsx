import { GlassmorphismControls } from "@/components/app/theme/GlassmorphismControls";
import { ThemeCards } from "@/components/app/theme/ThemePicker";
import { Section, SectionShell } from "../_components/SectionShell";

export default function AppearanceSettings() {
    return (
        <SectionShell
            title="Appearance"
            description="Customize how Warmbly looks and feels. Preferences are saved in this browser."
        >
            <Section
                eyebrow="Theme"
                description="System follows your device and switches with it."
            >
                <ThemeCards />
            </Section>

            <Section
                eyebrow="Glassmorphism"
                description="Layer translucent frosted glass surfaces across the dashboard over a backdrop image."
            >
                <GlassmorphismControls />
            </Section>
        </SectionShell>
    );
}
