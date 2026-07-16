import { Card } from "@/components/ui/card";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";

interface SkillsSectionProps {
  skills: Record<string, string[]>;
}

const CARD_STAGGER_MS = 90;
const CARD_ANIMATION_MS = 360;
const PILL_STAGGER_MS = 40;

export function SkillsSection({ skills }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const cards = useMemo(
    () =>
      Object.entries(skills).map(([category, skillList], index) => ({
        category,
        skillList,
        index
      })),
    [skills]
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleReduceMotionChange = () => setReduceMotion(mediaQuery.matches);

    setReduceMotion(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleReduceMotionChange);
    } else {
      mediaQuery.addListener(handleReduceMotionChange);
    }

    if (mediaQuery.matches) {
      setSectionVisible(true);
      return () => {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener("change", handleReduceMotionChange);
        } else {
          mediaQuery.removeListener(handleReduceMotionChange);
        }
      };
    }

    const sectionElement = sectionRef.current;
    if (!sectionElement) {
      return () => {};
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(sectionElement);

    return () => {
      observer.disconnect();
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleReduceMotionChange);
      } else {
        mediaQuery.removeListener(handleReduceMotionChange);
      }
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const relativeX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const relativeY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const tiltX = (0.5 - relativeY) * 7.5;
    const tiltY = (relativeX - 0.5) * 7.5;

    card.style.setProperty("--mouse-x", `${relativeX * 100}%`);
    card.style.setProperty("--mouse-y", `${relativeY * 100}%`);
    card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--mouse-x", "50%");
    card.style.setProperty("--mouse-y", "50%");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20" style={{ backgroundColor: "var(--paper)" }}>
      <div className="container px-4 md:px-8" style={{ maxWidth: "var(--maxw)" }}>
        <h2
          className="text-4xl md:text-5xl font-bold mb-12"
          style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
        >
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map(({ category, skillList, index }) => {
            const cardDelay = reduceMotion ? 0 : index * CARD_STAGGER_MS;
            const cardStyle: React.CSSProperties = {
              "--enter-delay": `${cardDelay}ms`,
              "--card-ty": sectionVisible ? "0px" : "20px",
              "--tilt-x": "0deg",
              "--tilt-y": "0deg",
              "--mouse-x": "50%",
              "--mouse-y": "50%"
            } as React.CSSProperties;

            return (
              <Card
                key={category}
                className={`card-elevated skills-card ${sectionVisible ? "skills-card-visible" : ""}`}
                style={{
                  ...cardStyle,
                  backgroundColor: "var(--paper-dim)",
                  borderColor: "var(--line)"
                }}
                onMouseMove={reduceMotion ? undefined : handleMouseMove}
                onMouseLeave={reduceMotion ? undefined : handleMouseLeave}
              >
                <div className="p-6 flex flex-col h-full">
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{ color: "var(--accent)", fontFamily: "var(--font-display)" }}
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill, pillIndex) => {
                      const pillDelay = reduceMotion
                        ? 0
                        : cardDelay + CARD_ANIMATION_MS + pillIndex * PILL_STAGGER_MS;

                      return (
                        <span
                          key={skill}
                          className="skill-pill text-sm font-medium transition duration-300 hover:text-[var(--accent)]"
                          style={{
                            color: "var(--ink)",
                            "--pill-delay": `${pillDelay}ms`
                          } as React.CSSProperties}
                        >
                          {skill}
                          {pillIndex < skillList.length - 1 ? <span className="skill-separator" aria-hidden="true">·</span> : null}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
