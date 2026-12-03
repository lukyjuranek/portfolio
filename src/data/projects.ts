import type { ImageMetadata } from 'astro';
import t1 from '../assets/img/thumbnail-1.jpg';
import t2 from '../assets/img/thumbnail-2.png';
import t3 from '../assets/img/thumbnail-3.png';
import t4 from '../assets/img/thumbnail-4.png';
import t5 from '../assets/img/thumbnail-5.png';
import t6 from '../assets/img/thumbnail-6.png';
import t7 from '../assets/img/thumbnail-7.png';
import t8 from '../assets/img/thumbnail-8.png';
import t10 from '../assets/img/thumbnail-10.png';
import t11 from '../assets/img/thumbnail-11.png';
import t12 from '../assets/img/thumbnail-12.png';
import t13 from '../assets/img/thumbnail-13.png';
import t14 from '../assets/img/thumbnail-14.png';
import t15 from '../assets/img/thumbnail-15.png';
import t16 from '../assets/img/thumbnail-16.png';
import t17 from '../assets/img/thumbnail-17.png';
import t18 from '../assets/img/thumbnail-18.png';
import t19 from '../assets/img/thumbnail-19.png';
import t20 from '../assets/img/thumbnail-20.png';

export interface Project {
  title: string;
  kind: string;
  text: string;
  image: ImageMetadata;
  href?: string;
  /** Omitted when the year isn't confirmed. */
  year?: number;
}

export const projects: Project[] = [
  { title: 'Quick-csv', kind: 'CLI tool', year: 2026, href: 'https://github.com/lukyjuranek/quickcsv', image: t20,
    text: 'A Rust command-line tool that shows a quick overview of a CSV dataset. Work in progress.' },
  { title: 'Athlete website', kind: 'Website', year: 2026, href: 'https://heidijurankova.com', image: t19,
    text: 'Website for an elite triathlete, with results, useful links and contact information.' },
  { title: 'Neural network game', kind: 'Machine learning', year: 2026, image: t18,
    text: 'Train a dense neural network to play a simple game, right in the browser. Built with TensorFlow.js and p5.js.' },
  { title: 'humaniza-palabras.es', kind: 'Website', year: 2025, href: 'https://humaniza-palabras.es', image: t16,
    text: 'Paraphrases Spanish text so it reads more human and natural.' },
  { title: 'Dental clinic', kind: 'Website', year: 2025, href: 'https://juranek-stomatologie.cz', image: t17,
    text: "Fully responsive, optimised website for my dad's dental clinic." },
  { title: 'Interval Master', kind: 'Mobile app', year: 2023, href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.stopwatch', image: t13,
    text: 'React Native app that lets coaches time several athletes at once and track their lap and interval times.' },
  { title: 'Arduino maze robot', kind: 'Robotics', year: 2023, href: 'https://github.com/lukyjuranek/arduino-maze-robot', image: t12,
    text: 'A university-class robot that solves a simple maze. I assembled the kit and wrote the navigation logic.' },
  { title: '1942', kind: 'Game', year: 2022, href: 'https://github.com/lukyjuranek/1942-game', image: t11,
    text: 'A 1942-inspired shooter written in Python with the retro engine Pyxel, for a university assignment.' },
  { title: 'Photo Trap', kind: 'Mobile app', year: 2021, href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.phototrapapp', image: t10,
    text: 'Photograph your desk before and after, then compare to see if anything was moved. 3,000 downloads on Google Play.' },
  { title: 'jurankovi-triatlon.cz, first design', kind: 'Website', year: 2021, href: 'https://jurankovi-triatlon-old.netlify.app', image: t7,
    text: 'The original design of the site for my sister and me.' },
  { title: 'Swimmer stopwatch', kind: 'Website', year: 2021, href: 'https://swimmer-stopwatch.netlify.app/', image: t8,
    text: 'A web stopwatch for timing two swimmers at once.' },
  { title: 'Wordlist generator', kind: 'CLI tool', year: 2020, href: 'https://github.com/lukyjuranek/wordlist-generator', image: t4,
    text: "Python CLI that builds password-cracking wordlists from a target's personal details, like name and birthdate." },
  { title: 'Mailbox destroyer', kind: 'Game', year: 2020, href: 'https://github.com/lukyjuranek/mailbox-destroyer', image: t2,
    text: 'Drive a bus, flatten mailboxes. A single-player game made in Unity.' },
  { title: "Don't miss", kind: 'Game', year: 2019, href: 'https://dont-miss.netlify.app', image: t3,
    text: "Single-player JavaScript game built with p5.js. Miss one shot and you're out." },
  { title: 'Webové frameworky', kind: 'Website', year: 2018, href: 'https://webove-frameworky.netlify.app', image: t5,
    text: 'A school project explaining React, jQuery and Bootstrap.' },
  { title: 'Tron arcade', kind: 'Game', year: 2018, href: 'https://tron-arcade.netlify.app', image: t6,
    text: 'My first JavaScript game: a two-player duel inspired by the Tron arcade cabinet.' },
  { title: 'Digital Nomad Trips', kind: 'Website', image: t15,
    text: 'A Flask web app that helps digital nomads find their next trip.' },
  { title: 'Simple Journal', kind: 'Mobile app', href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.journal', image: t14,
    text: 'A very simple journaling app made with React Native. Available on Google Play.' },
  { title: 'jurankovi-triatlon.cz', kind: 'Website', href: 'https://cranky-jepsen-08f35d.netlify.app', image: t1,
    text: "Results and race photos for my sister and me." },
];

/** Projects grouped by year, newest first; undated ones last. */
export function byYear(list: Project[]) {
  const groups = new Map<string, Project[]>();
  for (const p of list) {
    const key = p.year ? String(p.year) : 'Undated';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(p);
  }
  return [...groups.entries()].sort(([a], [b]) => {
    if (a === 'Undated') return 1;
    if (b === 'Undated') return -1;
    return Number(b) - Number(a);
  });
}

export function linkLabel(href: string) {
  if (href.includes('github.com')) return 'Source on GitHub';
  if (href.includes('play.google.com')) return 'Get it on Google Play';
  return 'Open the site';
}
