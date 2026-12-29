import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";
import "./CaseStudy.css";

const img = (file: string) => `/projects/horizon/${file}`;

const steps = [
  { stage: "Done", title: "Questions", text: "I wrote 13 interview questions and compared five habit apps." },
  { stage: "Done", title: "Practice interviews", text: "Google's Gemini played five different users, so I could test my questions." },
  { stage: "Done", title: "Plan", text: "Five draft personas, a user journey, and the structure of the app." },
  { stage: "Done", title: "Prototype", text: "A working app for iPhone and Android, to try the ideas on a real screen." },
  { stage: "Now", title: "Real people", text: "Talk to people who quit a habit app, and find out where I'm wrong." },
];

const studies = [
  {
    title: "One missed day is not a failure",
    text: "In a 2010 study of how habits form, missing one chance to do a habit didn't seriously harm the process. So in Horizon, one quiet day never ends a streak.",
    source: "Lally and others, 2010",
    href: "https://doi.org/10.1002/ejsp.674",
  },
  {
    title: "A broken streak can make people stop",
    text: "A 2023 study found that seeing a broken streak makes people less likely to carry on. So in Horizon, a streak can be paused before it breaks.",
    source: "Silverman and Barasch, 2023",
    href: "https://doi.org/10.1093/jcr/ucac029",
  },
];

const screens = [
  { file: "rest.jpg", title: "Life happens", text: "One tap pauses everything, for a day, a week, or until you come back.", alt: "Life happens screen with buttons: just for today, for the next 3 days, for a week, until I come back" },
  { file: "resting.jpg", title: "Resting", text: "The sky turns grey and quiet. The streak waits at the same number.", alt: "Today screen while resting: Rest up, Nuwi. Streak paused at 27 days" },
  { file: "cards.jpg", title: "Energy, not alarms", text: "Habits are grouped by the energy they need, not by the clock.", alt: "Habits grouped under Steady, Chill and High energy, with a counter, a timer and a simple check" },
  { file: "lab.jpg", title: "Numbers, if you want them", text: "The garden is for feeling. The Data Lab is for people who love detail.", alt: "The Data Lab: 27 days shown up, 82 percent of planned days, and a sixteen-week activity map" },
];

const rules = [
  { title: "No red marks", text: "A missed day is never shown in red or called a failure." },
  { title: "Small counts in full", text: "One page instead of fifteen minutes still counts as a full day." },
  { title: "Skipping is neutral", text: "Skipped and rest days leave the numbers alone. They don't lower them." },
  { title: "Plants never shrink", text: "The garden grows when you care for a habit, and it waits when you're away." },
];

const roles = [
  { title: "Me", text: "I chose the problem and the idea of calm over streaks, wrote the research questions, and directed the personas, the user journey and the app's structure." },
  { title: "Claude", text: "Anthropic's AI assistant wrote the prototype's code with me, from my requests." },
  { title: "Gemini", text: "Google's model played the five practice users. Their answers are ideas to test, not evidence." },
];

const limits = [
  { title: "No real interviews yet", text: "Everything I believe about these users is still a guess until real people confirm it or prove me wrong." },
  { title: "No home screen widget", text: "My plan says logging a habit should not need opening the app. The prototype can't do that yet." },
  { title: "One phone only", text: "Habits stay on the device. That is private, but they don't move to a new phone." },
  { title: "Not in the app stores", text: "The prototype is for testing ideas. It isn't ready for the public." },
];

const stack = ["UX research", "Personas", "User journey", "Information architecture", "React Native", "Expo", "TypeScript"];

export default function Horizon() {
  usePageMeta(
    "Horizon — Case study by Nuwinda Lakshan",
    "Horizon is a calm habit tracker in research: streaks that pause, small steps that count, and an early prototype for iPhone and Android.",
  );

  return (
    <article className="np">
      <section className="np-hero">
        <div>
          <Link to="/projects" className="np-back">← All projects</Link>
          <h1>Horizon</h1>
          <span className="status-badge">Research</span>
          <p className="np-tagline">A calm habit tracker, with streaks that pause when life does</p>
          <p>
            In many habit apps, one bad week sends you back to day one. Horizon asks a different
            question: what if the app were kind on the days you can't keep up? I'm still researching
            it, with an early prototype to try the ideas.
          </p>
        </div>
        <figure className="np-flyers">
          <img src={img("today.jpg")} width={720} height={1558} alt="Today screen: a sun over green hills, a 27-day streak with a pause button, and an energy check-in" />
          <img src={img("garden.jpg")} width={720} height={1558} alt="Progress screen: each habit shown as a growing plant in a garden" />
          <figcaption>Two screens from the prototype. All habits and numbers in these pictures are samples.</figcaption>
        </figure>
      </section>

      <section>
        <h2>Where the project is now</h2>
        <p className="np-lead">
          I started in September 2026 with research, and built the prototype in November. The most
          important step is still ahead.
        </p>
        <ol className="np-steps">
          {steps.map(({ stage, title, text }) => (
            <li key={title} className={stage === "Now" ? "is-me" : undefined}>
              <span>{stage}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Two studies behind the idea</h2>
        <div className="np-two">
          {studies.map(({ title, text, source, href }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <p className="np-note"><a href={href} target="_blank" rel="noreferrer">{source}</a></p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Designed for the bad days</h2>
        <p className="np-lead">
          My user journey has one breaking point: the busy week, and the moment you open the app again
          after it. These screens start from there.
        </p>
        <div className="np-phones">
          {screens.map(({ file, title, text, alt }) => (
            <figure key={file}>
              <img loading="lazy" src={img(file)} width={640} height={1385} alt={alt} />
              <h3>{title}</h3>
              <figcaption>{text}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2>Four rules the app follows</h2>
        <div className="np-two">
          {rules.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section>
        <h2>Who did what</h2>
        <div className="np-three">
          {roles.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section>
        <h2>What's missing today</h2>
        <div className="np-two">
          {limits.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section>
        <h2>Methods and tools</h2>
        <ul className="np-stack">
          {stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section className="np-cta">
        <h2>Have you quit a habit app?</h2>
        <p>I'd love to hear why. A talk takes 15 to 20 minutes.</p>
        <Link to="/contact" className="np-button">Tell me your story</Link>
      </section>
    </article>
  );
}
