import type { ImageMetadata } from 'astro';
import slorLogo from '../assets/journey/slor.jpg';
import ritLogo from '../assets/journey/rit.svg';
import nyuLogo from '../assets/journey/nyu.svg';
import googleLogo from '../assets/journey/google.svg';

export const headline = "Nick Greenquist";

export const subhead = "Senior Software Engineer at Google Play. I build recommendation infrastructure that other teams adopt.";

export const bioIntro = `For seven years I've worked on <a href="https://play.google.com/store/games">Google Play Store Personalization</a>: candidate generation, ranking features and serving infrastructure for the recommender systems that connect billions of Android users with their next app or game. My best work follows one pattern: solve a problem for one surface, then build it so the next team adopts it instead of rebuilding it.`;

/** Shared platforms: described at pattern level only (no figures, surface names or internal systems). */
export const platformsLead = `Four times, that became a shared platform:`;

export interface Platform {
  name: string;
  adoption: string;
}

export const platforms: Platform[] = [
  { name: "Real-time impression demotion", adoption: "adopted by other Play surfaces" },
  { name: "Search quality and safety guardrails", adoption: "used across a major Play surface" },
  { name: "Experiment-analysis tooling", adoption: "the standard analysis for a new Play surface" },
  { name: "Language-profile targeting", adoption: "in the standard playbook for global merchandising campaigns" },
];

/** Public launches, linked to the press coverage. */
export const pressLead = `Launches I worked on that made the press: Play Store <a href="https://tech.yahoo.com/general/articles/google-play-stores-trending-searches-223006856.html" target="_blank" rel="noopener noreferrer">Trending Searches</a> (which I led), <a href="https://www.androidpolice.com/play-store-search-bar-gone/" target="_blank" rel="noopener noreferrer">Search Home</a>, and <a href="https://techcrunch.com/2020/08/31/google-launches-google-kids-space-a-kids-mode-feature-for-android-initially-on-lenovo-tablets/" target="_blank" rel="noopener noreferrer">Google Kids Space</a>.`;

export const journeyLead = `The road here was a bit winding:`;

export interface JourneyStep {
  years: string;
  title: string;
  blurb: string;
  icon?: string;
  logo?: ImageMetadata;
  /** Tailwind width class for the logo inside the node; overrides the aspect-ratio default */
  logoWidth?: string;
  /** Optional outbound link wrapping the logo node */
  href?: string;
}

export const journey: JourneyStep[] = [
  {
    years: "Six summers",
    logo: slorLogo,
    logoWidth: "w-[82%]",
    href: "https://www.springlakeboro.org/",
    title: "Ocean Lifeguard, Spring Lake, NJ",
    blurb: `My Baywatch career: six summers guarding the Jersey Shore with <a href="https://www.instagram.com/springlakeoceanrescue/" target="_blank" rel="noopener noreferrer">Spring Lake Ocean Rescue</a>.`,
  },
  {
    years: "2012 – 2017",
    logo: ritLogo,
    href: "https://www.rit.edu/",
    title: "Rochester Institute of Technology (BS)",
    blurb: `BS in Game Design &amp; Development, CS minor. Wrestled four years for the <a href="https://ritathletics.com/sports/wrestling" target="_blank" rel="noopener noreferrer">NCAA D3 program</a> where I was team captain and a 3× Academic All-American.`,
  },
  {
    years: "2015 – 2018",
    icon: "💻",
    title: "Four SWE Internships",
    blurb: `Frontend, backend, and data engineering at <a href="http://ehealthtechnologies.com" target="_blank" rel="noopener noreferrer">eHealth Technologies</a>, <a href="http://geekhive.com/" target="_blank" rel="noopener noreferrer">GeekHive</a>, <a href="https://www.enigma.com/" target="_blank" rel="noopener noreferrer">Enigma</a>, and <a href="https://www.bluecore.com/" target="_blank" rel="noopener noreferrer">Bluecore</a>.`,
  },
  {
    years: "2017 – 2019",
    logo: nyuLogo,
    href: "https://www.nyu.edu/",
    title: "New York University, Courant (MS)",
    blurb: `MS in Computer Science focused on Machine Learning and AI: where recommender systems hooked me and I published my <a href="#publications">first research</a>.`,
  },
  {
    years: "2019 – now",
    logo: googleLogo,
    href: "https://www.google.com/",
    title: "Google",
    blurb: `Joined the <a href="https://play.google.com/store/games" target="_blank" rel="noopener noreferrer">Google Play Personalization</a> team out of grad school; now a Senior SWE building Play Store recommendation systems for billions of users.`,
  },
  {
    years: "2025 – forever",
    icon: "👶",
    title: "Dad",
    blurb: `The newest and most important title and role. Everything else I'm into lives further down this page, in <a href="#away-from-the-keyboard">Away from the Keyboard</a>.`,
  },
];
