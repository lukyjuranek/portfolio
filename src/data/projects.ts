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

export type Tag = 'Web' | 'Game' | 'App' | 'ML' | 'CLI' | 'Other';

export interface Project {
  title: string;
  tag: Tag;
  text: string;
  image: ImageMetadata;
  href?: string;
  /** Omitted when the year isn't confirmed. */
  year?: number;
}

// Wording kept from the original site; only apostrophes made typographic.
export const projects: Project[] = [
  { title: 'Quick-csv', tag: 'CLI', year: 2026, href: 'https://github.com/lukyjuranek/quickcsv', image: t20,
    text: 'CLI tool written in Rust to quickly show an overview of a CSV dataset. Work in progress…' },
  { title: 'Athlete Website', tag: 'Web', year: 2026, href: 'https://heidijurankova.com', image: t19,
    text: 'Elite triathlete website with useful links and contact information.' },
  { title: 'Neural Network Game', tag: 'ML', year: 2026, image: t18,
    text: 'A game where you can train a dense neural network to play a simple game. Built with TensorFlow.js and p5.js' },
  { title: 'Digital Nomad Trips', tag: 'Web', image: t15,
    text: 'Flask web app that helps digital nomads find the best trips.' },
  { title: 'humaniza-palabras.es', tag: 'Web', year: 2025, href: 'https://humaniza-palabras.es', image: t16,
    text: 'A website that helps you paraphrase Spanish text making it more human and natural.' },
  { title: 'Dental Clinic', tag: 'Web', year: 2025, href: 'https://juranek-stomatologie.cz', image: t17,
    text: 'Fully responsive and optimized website for my dad’s dental clinic.' },
  { title: 'Simple Journal', tag: 'App', href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.journal', image: t14,
    text: 'Very simple journaling app created with React Native. Available on Google Play.' },
  { title: 'Interval Master', tag: 'App', year: 2023, href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.stopwatch', image: t13,
    text: 'React Native app that lets coaches time multiple athletes at once and track their lap and interval times all at once. Available on Google Play.' },
  { title: 'jurankovi-triatlon.cz', tag: 'Web', href: 'https://cranky-jepsen-08f35d.netlify.app', image: t1,
    text: 'Personal webpage with mine and my sister’s sport photos and results.' },
  { title: 'Don’t miss', tag: 'Game', year: 2019, href: 'https://dont-miss.netlify.app', image: t3,
    text: 'Single-player javascript game. One missed shot and you’re dead. I used the javascript library p5.js for this project.' },
  { title: '1942', tag: 'Game', year: 2022, href: 'https://github.com/lukyjuranek/1942-game', image: t11,
    text: '1942 inspired python game created in the retro game engine called Pyxel. This game has been made as a part of a university assignment.' },
  { title: 'Wordlist generator', tag: 'Other', year: 2020, href: 'https://github.com/lukyjuranek/wordlist-generator', image: t4,
    text: 'CLI tool written in Python that creates wordlists for password cracking based on target’s personal information like name and birthdate.' },
  { title: 'Photo Trap', tag: 'App', year: 2021, href: 'https://play.google.com/store/apps/details?id=com.lukasjuranek.phototrapapp', image: t10,
    text: 'App created to learn React Native. You can take a photo of something like your desk before and after and then compare the photos to see if something has been moved or taken. Available on Google Play with 3,000 downloads.' },
  { title: 'Arduino maze robot', tag: 'Other', year: 2023, href: 'https://github.com/lukyjuranek/arduino-maze-robot', image: t12,
    text: 'Arduino robot that I programmed in my university class to solve a simple maze. The robot was already designed I only assembled it and coded the logic.' },
  { title: 'Mailbox destroyer', tag: 'Game', year: 2020, href: 'https://github.com/lukyjuranek/mailbox-destroyer', image: t2,
    text: 'Single-player bus driving game where your goal is to destroy mailboxes by driving into them. It was created in Unity.' },
  { title: 'Webové frameworky', tag: 'Web', year: 2018, href: 'https://webove-frameworky.netlify.app', image: t5,
    text: 'Simple website made for a school project. This website is about ReactJS, jQuery and Bootstrap.' },
  { title: 'Tron arcade', tag: 'Game', year: 2018, href: 'https://tron-arcade.netlify.app', image: t6,
    text: 'My first javascript game. It’s a two-player game inspired by the arcade game from Tron.' },
  { title: 'jurankovi-triatlon.cz', tag: 'Web', year: 2021, href: 'https://jurankovi-triatlon-old.netlify.app', image: t7,
    text: 'Old design of jurankovi-triatlon.cz.' },
  { title: 'Swimmer stopwatch', tag: 'Web', year: 2021, href: 'https://swimmer-stopwatch.netlify.app/', image: t8,
    text: 'Web-based stopwatch for timing two swimmers.' },
];

/** Projects grouped by year, newest first; undated ones last. Order inside a year is kept. */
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
