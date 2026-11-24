import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-wire">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <SectionHeading eyebrow="$ cat about.md" title="About" />
        <RevealOnScroll className="space-y-4">
          {profile.summary.map((para, i) => (
            <p key={i} className="leading-relaxed text-ink-muted">
              {para}
            </p>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
