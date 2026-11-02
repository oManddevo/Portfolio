import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "../styles/ExperienceReel.module.css";

const SLIDE_MS = 6500;

// One slide per employer, newest first. Text comes from the resume; images are each company's own press imagery.
const slides = [
  {
    company: "Airbnb",
    role: "Tech lead · Guest checkout",
    text: "Led the identity and payment services behind guest checkout, and contributed to Reserve Now, Pay Later, Total Price Display and the AI customer service agent.",
    products: ["Reserve Now, Pay Later", "Total Price Display", "AI support agent"],
    image: "airbnb",
    width: 1600,
    height: 1066,
    position: "center 40%",
    alt: "An Airbnb host welcomes two guests arriving with suitcases",
    credit: "Airbnb Newsroom",
  },
  {
    company: "HealthTap",
    role: "Founding engineer · Virtual care",
    text: "Founding engineer on Virtual Primary Care, and scaled the video and chat platform to 50K+ visits a month at 99.9% uptime.",
    products: ["Virtual Primary Care", "HealthTap Prime", "Ubie partnership"],
    image: "healthtap",
    width: 1600,
    height: 900,
    position: "left center",
    alt: "HealthTap app screens for Dr. A.I., its virtual physician assistant",
    credit: "HealthTap via PR Newswire",
  },
  {
    company: "Amazon",
    role: "Brand protection · Checkout",
    text: "Built brand protection APIs for Brand Registry, Transparency and Project Zero, and shipped 25+ checkout and seller billing features for 5M+ users.",
    products: ["Brand Registry", "Transparency", "Project Zero"],
    image: "amazon",
    width: 1600,
    height: 1066,
    position: "center 55%",
    alt: "A smiling customer opens a box with the Amazon smile logo",
    credit: "About Amazon",
  },
];

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Auto-advancing employer slideshow for the About section: each new slide wipes in from the right over the
// previous one with a slow zoom, its text rises in, and the tab's progress bar drives the timing (the next
// slide starts when the bar fills). Pauses on hover, keyboard focus, when off screen, or with the pause button;
// does not auto-advance for visitors who prefer reduced motion.
export default function ExperienceReel() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(null);
  // Bumped each time a slide becomes active so its layer remounts and its wipe/zoom animations restart.
  const [stamps, setStamps] = useState(() => slides.map(() => 0));
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);
  const swipeX = useRef(null);

  const running = playing && !hovered && !focused && inView;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  const goTo = (index) => {
    const next = (index + slides.length) % slides.length;
    if (next === active) return;
    setPrevious(active);
    setActive(next);
    setStamps((current) => current.map((stamp, i) => (i === next ? stamp + 1 : stamp)));
  };

  const handleTabKey = (e) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + slides.length) % slides.length;
    goTo(next);
    tabRefs.current[next]?.focus();
  };

  // Swipe left/right on touch screens.
  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse") swipeX.current = e.clientX;
  };
  const handlePointerUp = (e) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) goTo(active + (dx < 0 ? 1 : -1));
  };

  const playState = running ? "running" : "paused";

  return (
    <div
      ref={rootRef}
      className={styles.reel}
      style={{ "--slide-ms": `${SLIDE_MS}ms` }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Companies I have built products for"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className={styles.stage} onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}>
        {slides.map((slide, i) => {
          const isActive = i === active;
          const isPrevious = i === previous;
          const layerClass = [
            styles.layer,
            isActive && styles.isActive,
            isActive && previous !== null && styles.isEntering,
            isPrevious && styles.isPrevious,
            isPrevious && styles.isLeaving,
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <div key={`${i}-${stamps[i]}`} className={layerClass} aria-hidden={!isActive}>
              <img
                src={`/images/experience/${slide.image}-1600.webp`}
                srcSet={`/images/experience/${slide.image}-800.webp 800w, /images/experience/${slide.image}-1600.webp 1600w`}
                sizes="(min-width: 900px) 60vw, 100vw"
                width={slide.width}
                height={slide.height}
                alt={isActive ? slide.alt : ""}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={styles.zoom}
                style={{
                  objectPosition: slide.position,
                  transformOrigin: slide.position,
                  animationPlayState: isActive || isPrevious ? playState : "paused",
                }}
              />
            </div>
          );
        })}
        <div className={styles.stageShade} aria-hidden />
      </div>

      <div className={styles.panel}>
        <div className={styles.copyStack} aria-live={running ? "off" : "polite"}>
          {slides.map((slide, i) => (
            <div
              key={slide.company}
              className={`${styles.copy} ${i === active ? styles.isActive : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${slide.company}`}
              aria-hidden={i !== active}
            >
              <p className={styles.counter}>
                Where I&apos;ve built · {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </p>
              <h3 className={styles.company}>{slide.company}</h3>
              <p className={styles.role}>{slide.role}</p>
              <p className={styles.text}>{slide.text}</p>
              <ul className={styles.products}>
                {slide.products.map((product) => (
                  <li key={product}>{product}</li>
                ))}
              </ul>
              <p className={styles.credit}>Image: {slide.credit}</p>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <div className={styles.tabs} role="tablist" aria-label="Choose a company" onKeyDown={handleTabKey}>
            {slides.map((slide, i) => (
              <button
                key={slide.company}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
                onClick={() => goTo(i)}
              >
                <span className={styles.tabLabel}>{slide.company}</span>
                <span className={styles.track} aria-hidden>
                  {i === active ? (
                    <span
                      key={stamps[i]}
                      className={styles.fill}
                      style={{ animationPlayState: playState }}
                      onAnimationEnd={(e) => {
                        if (e.target === e.currentTarget) goTo(active + 1);
                      }}
                    />
                  ) : (
                    i < active && <span className={styles.fillDone} />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.playButton}
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
