import { useRef } from "react";
import { Bot, Users } from "lucide-react";
import ExperienceReel from "./ExperienceReel";
import site from "../data/site.json";
import { useSectionTransition } from "../hooks/useSectionTransition";
import styles from "../styles/Sections.module.css";

const teamNote =
  "Based in Miami and working remotely with US teams since 2019. Builds AI-native with Claude Code and Cursor, with every prompt or model change gated by an evaluation suite on labeled transcripts.";

const stats = [
  { value: "15+", label: "Years Exp." },
  { value: "−42%", label: "Hallucinations" },
  { value: "PCI DSS", label: "Tokenization" },
  { value: "Fintech", label: "Focus" },
];

const About = () => {
  const sectionRef = useRef(null);
  useSectionTransition(sectionRef);

  return (
    <section ref={sectionRef} className={styles.aboutSection} id="about">
      <div className={styles.glowBg} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={styles.heroGrid}>
          <div data-reveal className="w-full md:w-1/3 flex flex-col items-center md:items-start">
            <div className={styles.imageWrapper}>
              <img src="/images/ts-logo.png" alt="Thomas Reddy logo" />
              <div className={styles.imageCaption}>
                <div className="mx-auto flex max-w-[60%] flex-col items-center text-center text-sky-300">
                  <span className="text-xs font-mono uppercase tracking-widest">{site.hero.title}</span>
                </div>
              </div>
            </div>
          </div>

          <div data-reveal className="w-full md:w-2/3 flex flex-col justify-center gap-8">
            <div className={styles.positionEyebrow}>
              <Bot size={14} aria-hidden />
              {site.hero.title}
            </div>
            <div className={`text-gray-300 flex flex-col gap-5 ${styles.overviewBlock}`}>
              {site.summary.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div data-reveal>
          <ExperienceReel />
        </div>

        <div data-reveal className={styles.heroMeta}>
          <div className={styles.teamNote}>
            <Users size={20} className={styles.teamNoteIcon} aria-hidden />
            <p>{teamNote}</p>
          </div>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
