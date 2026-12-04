"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { projects } from "./content";
import styles from "./hero-carousel.module.css";

const slides = projects.map((project, index) => ({
  image: index === 0 ? "/abstra-hero.png" : project.image,
  alt: `${project.name} concept website`,
  category: `${project.industry.toUpperCase()} · CONCEPT PROJECT`,
  tagline: project.tagline,
}));

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPlaying]);

  return (
    <div
      className="hero-visual"
      role="region"
      aria-label="Featured website concepts"
      aria-roledescription="carousel"
    >
      <div className="hero-stamp">
        <b>SHARP / 01</b>DESIGNED WITH INTENT
      </div>
      <div className="hero-poster">
        {slides.map((slide, index) => (
          <Image
            key={`${slide.image}-${index}`}
            className={`hero-photo ${styles.slide}${index === activeIndex ? ` ${styles.active}` : ""}`}
            src={slide.image}
            alt={index === activeIndex ? slide.alt : ""}
            aria-hidden={index !== activeIndex}
            fill
            priority={index === 0}
            sizes="(max-width: 680px) 90vw, 45vw"
          />
        ))}
        <div className="hero-poster-caption" aria-live="off">
          <div>
            <span>{activeSlide.category}</span>
            <strong>{activeSlide.tagline}</strong>
          </div>
          <button
            className={styles.carouselToggle}
            type="button"
            aria-label={isPlaying ? "Pause image carousel" : "Play image carousel"}
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </div>
      <div className="hero-device">
        <Image
          key={activeSlide.image}
          src={activeSlide.image}
          alt={`Mobile view of ${activeSlide.alt.toLowerCase()}`}
          fill
          sizes="125px"
        />
      </div>
      <div className="hero-annotation">
        <span>STRATEGY + DESIGN</span>
        <strong>Made to feel like you.</strong>
      </div>
    </div>
  );
}
