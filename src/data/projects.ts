import type { ImageMetadata } from "astro";

import thumbQuickCsv from "../assets/img/thumbnail-20.png";
import thumbAthlete from "../assets/img/thumbnail-19.png";
import thumbNnGame from "../assets/img/thumbnail-18.png";
import thumbDental from "../assets/img/thumbnail-17.png";
import thumbIntervalMaster from "../assets/img/thumbnail-13.png";
import thumbPhotoTrap from "../assets/img/thumbnail-10.png";

export type ProjectType = "Web" | "App" | "Game" | "CLI" | "ML" | "Hardware";

export interface Project {
  title: string;
  description: string;
  type: ProjectType;
  /** Only list technologies that are confirmed. Leave empty rather than guess. */
  stack: string[];
  href?: string;
  /** Leave undefined when the year is not confirmed. */
  year?: number;
  /** Short standout fact shown on the card, e.g. a download count. */
  highlight?: string;
}

export interface FeaturedProject extends Project {
  image: ImageMetadata;
}

/** Shown as large cards, in this order (newest first). */
export const featuredProjects: FeaturedProject[] = [
  {
    title: "Quick-csv",
    description: "CLI tool that gives you a quick overview of a CSV dataset right in the terminal. Work in progress.",
    type: "CLI",
    stack: ["Rust"],
    href: "https://github.com/lukyjuranek/quickcsv",
    year: 2026,
    image: thumbQuickCsv,
  },
  {
    title: "Neural Network Game",
    description: "A game where you train a dense neural network in the browser to play a simple game.",
    type: "ML",
    stack: ["TensorFlow.js", "p5.js"],
    href: "https://nn-game.netlify.app",
    year: 2026,
    image: thumbNnGame,
  },
  {
    title: "Athlete Website",
    description: "Website for an elite triathlete with results, useful links and contact information.",
    type: "Web",
    stack: ["Astro"],
    href: "https://heidijurankova.com",
    year: 2026,
    image: thumbAthlete,
  },
  {
    title: "Dental Clinic",
    description: "Fully responsive and optimized website for my dad's dental clinic.",
    type: "Web",
    stack: ["Astro"],
    href: "https://juranek-stomatologie.cz",
    year: 2025,
    image: thumbDental,
  },
  {
    title: "Interval Master",
    description: "Lets coaches time multiple athletes at once and track their lap and interval times. Available on Google Play.",
    type: "App",
    stack: ["React Native"],
    href: "https://play.google.com/store/apps/details?id=com.lukasjuranek.stopwatch",
    year: 2023,
    image: thumbIntervalMaster,
  },
  {
    title: "Photo Trap",
    description:
      "Take a photo of your desk before and after, then compare them to see if anything was moved or taken. Available on Google Play.",
    type: "App",
    stack: ["React Native"],
    href: "https://play.google.com/store/apps/details?id=com.lukasjuranek.phototrapapp",
    year: 2021,
    highlight: "3,000 downloads",
    image: thumbPhotoTrap,
  },
];

/** Shown as a compact list. Sorted by year (newest first) at render time. */
export const otherProjects: Project[] = [
  {
    title: "humaniza-palabras.es",
    description: "Paraphrases Spanish text to make it sound more human and natural.",
    type: "Web",
    stack: ["Vite"],
    href: "https://humaniza-palabras.es",
    year: 2025,
  },
  {
    title: "Arduino maze robot",
    description: "Assembled a pre-designed robot and programmed it to solve a simple maze for a university class.",
    type: "Hardware",
    stack: ["Arduino"],
    href: "https://github.com/lukyjuranek/arduino-maze-robot",
    year: 2023,
  },
  {
    title: "1942",
    description: "1942-inspired game built in the retro engine Pyxel for a university assignment.",
    type: "Game",
    stack: ["Python", "Pyxel"],
    href: "https://github.com/lukyjuranek/1942-game",
    year: 2022,
  },
  {
    title: "Swimmer stopwatch",
    description: "Web-based stopwatch for timing two swimmers.",
    type: "Web",
    stack: [],
    href: "https://swimmer-stopwatch.netlify.app/",
    year: 2021,
  },
  {
    title: "jurankovi-triatlon.cz (2021 design)",
    description: "Earlier design of the family triathlon website.",
    type: "Web",
    stack: [],
    href: "https://jurankovi-triatlon-old.netlify.app",
    year: 2021,
  },
  {
    title: "Wordlist generator",
    description: "Creates password-cracking wordlists from a target's personal information like name and birthdate.",
    type: "CLI",
    stack: ["Python"],
    href: "https://github.com/lukyjuranek/wordlist-generator",
    year: 2020,
  },
  {
    title: "Mailbox destroyer",
    description: "Single-player game where you drive a bus into mailboxes.",
    type: "Game",
    stack: ["Unity"],
    href: "https://github.com/lukyjuranek/mailbox-destroyer",
    year: 2020,
  },
  {
    title: "Don't miss",
    description: "Single-player browser game. One missed shot and you're dead.",
    type: "Game",
    stack: ["JavaScript", "p5.js"],
    href: "https://dont-miss.netlify.app",
    year: 2019,
  },
  {
    title: "Webové frameworky",
    description: "School project website about ReactJS, jQuery and Bootstrap.",
    type: "Web",
    stack: [],
    href: "https://webove-frameworky.netlify.app",
    year: 2018,
  },
  {
    title: "Tron arcade",
    description: "My first JavaScript game: a two-player game inspired by the Tron arcade.",
    type: "Game",
    stack: ["JavaScript"],
    href: "https://tron-arcade.netlify.app",
    year: 2018,
  },
  {
    title: "jurankovi-triatlon.cz",
    description: "Personal site with my sister's and my sport photos and results.",
    type: "Web",
    stack: [],
    href: "https://cranky-jepsen-08f35d.netlify.app",
  },
  {
    title: "Digital Nomad Trips",
    description: "Web app that helps digital nomads find the best trips.",
    type: "Web",
    stack: ["Python", "Flask"],
  },
  {
    title: "Simple Journal",
    description: "Very simple journaling app. Available on Google Play.",
    type: "App",
    stack: ["React Native"],
    href: "https://play.google.com/store/apps/details?id=com.lukasjuranek.journal",
  },
];

/** Newest first; projects without a confirmed year go last. */
export function byYearDesc(a: Project, b: Project): number {
  return (b.year ?? 0) - (a.year ?? 0);
}
