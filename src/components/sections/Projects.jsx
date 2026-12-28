import { useRef, useState, useEffect, useCallback } from "react";
import { motion as Motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { projects } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();

  /* ── Parallax judul saat scroll vertikal ── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headingX = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-28, 28]
  );

  /* ── Drag & scroll state ── */
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef(0);
  const dragStartScroll = useRef(0);

  /* Sync dot indicator with scroll position */
  const syncIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const trackCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;

    Array.from(el.children).forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < minDist) { minDist = dist; closest = i; }
    });

    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", syncIndex, { passive: true });
    return () => el.removeEventListener("scroll", syncIndex);
  }, [syncIndex]);

  /* ── Pointer drag on desktop ── */
  function onPointerDown(e) {
    if (reduceMotion) return;
    /* Skip on touch — let native scroll handle it */
    if (e.pointerType === "touch") return;
    const el = trackRef.current;
    if (!el) return;
    dragStartX.current = e.clientX;
    dragStartScroll.current = el.scrollLeft;
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const el = trackRef.current;
    if (!el) return;
    const delta = dragStartX.current - e.clientX;
    el.scrollLeft = dragStartScroll.current + delta;
  }

  function onPointerUp() {
    if (!isDragging) return;
    setIsDragging(false);
  }

  /* ── Dot indicator nav ── */
  function goTo(index) {
    setActiveIndex(index);
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[index];
    if (!card) return;
    /* Scroll so the card center aligns with the track center */
    const trackCenter = el.clientWidth / 2;
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    el.scrollTo({ left: cardCenter - trackCenter, behavior: "smooth" });
  }

  return (
    <section
      className="section section--bordered projects-section"
      id="work"
      ref={sectionRef}
    >
      {/* Heading with subtle horizontal parallax on scroll */}
      <Motion.div
        className="container"
        style={reduceMotion ? {} : { x: headingX }}
      >
        <SectionHeading
          number="02"
          eyebrow="SELECTED WORK"
          title="A few things I've been working on."
          description="A selection of experiments and products. Some are still evolving — the process is part of the work."
        />
      </Motion.div>

      {/* Horizontal scroll track */}
      <div
        className="projects-scroll-outer"
        role="region"
        aria-label="Projects carousel"
      >
        <div
          ref={trackRef}
          className={`projects-track${isDragging ? " is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isDragging={isDragging}
            />
          ))}
        </div>

        {/* Progress indicator */}
        <div className="projects-indicator container" aria-hidden="true">
          <div className="projects-indicator__dots">
            {projects.map((_, i) => (
              <button
                key={i}
                className={`projects-dot${activeIndex === i ? " projects-dot--active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to project ${i + 1}`}
                tabIndex={0}
              />
            ))}
          </div>
          <span className="mono projects-indicator__count">
            {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
