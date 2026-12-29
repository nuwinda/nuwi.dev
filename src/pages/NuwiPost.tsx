import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";
import "./CaseStudy.css";

const img = (file: string) => `/projects/nuwipost/${file}`;

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nuwinda-lakshan-344a73214/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597761219859" },
  { label: "Instagram", href: "https://www.instagram.com/nuwi.dev_/" },
  { label: "TikTok", href: "https://www.tiktok.com/@nuwi.dev" },
];

const numbers = [
  { value: "4", label: "social networks, each with real posts" },
  { value: "9", label: "workflows switched on in n8n" },
  { value: "3,748", label: "automatic runs, 8 of them failed" },
  { value: "$0", label: "to run each month, on free plans" },
];

const steps = [
  { who: "n8n", title: "Collect", text: "Reads 5 tech news sites once a day and sends me up to 10 headlines." },
  { who: "Me", title: "Pick a story", text: "I tap a number in Discord." },
  { who: "n8n", title: "Write", text: "Gemini writes one post for each network. n8n draws the flyer." },
  { who: "Me", title: "Approve", text: "I tap a tick or a cross, or reply with a new text." },
  { who: "n8n", title: "Publish", text: "Checks every 15 minutes, posts, and sends the link back to Discord." },
];

const problems = [
  { title: "Approval buttons that work on a phone", text: "n8n's own approval buttons link to localhost, which a phone can't open. The workflow reads reactions from Discord every minute instead, so my computer never has to be open to the internet." },
  { title: "Missed taps in Discord", text: "Ten quick taps hit Discord's rate limit, and some picks were lost. The workflow now waits 1.3 seconds between reads and keeps the old state when Discord doesn't answer." },
  { title: "Pictures without paying for them", text: "Gemini's free plan covers text but not images. So Gemini writes the flyer's words, and code inside n8n draws the 1080 by 1350 picture." },
  { title: "TikTok's rule against personal tools", text: "TikTok doesn't accept apps made to post to your own account. Posts go through Buffer's free plan, which is allowed to publish there." },
  { title: "A public address for Instagram pictures", text: "Instagram fetches pictures from the web, and my computer isn't on it. Each picture is first stored as a hidden photo on the Facebook Page, and Instagram reads it from there." },
  { title: "Timers that stop during sleep", text: "n8n's timers count only the time the computer is awake, so one long overnight wait made the morning headlines hours late. The workflow now wakes every 10 minutes and checks the hour itself." },
];

const roles = [
  { title: "Me", text: "I set the goal and the rules: my own computer, no payments, and my approval before anything is public. I chose the topic, the networks and the flyer style, set up the accounts and keys, and used it with real posts." },
  { title: "Claude", text: "Anthropic's AI assistant built the workflows and their code from my requests, tested them against stand-in services, and helped install and fix them in my n8n." },
  { title: "Gemini", text: "Google's model runs inside the system. It writes the posts and the flyer text for each story I pick." },
];

const limits = [
  { title: "It sleeps when my computer does", text: "Posts go out only while the computer is awake. A small server would fix that, but it costs money each month." },
  { title: "X is on hold", text: "X charges for every post made this way, and I decided to run this without paying for anything." },
];

const stack = ["n8n", "Docker", "JavaScript", "Discord bot", "Gemini API", "LinkedIn API", "Meta Graph API", "Buffer API", "RSS feeds"];

export default function NuwiPost() {
  usePageMeta(
    "NuwiPost — Case study by Nuwinda Lakshan",
    "How NuwiPost turns daily tech news into social media posts with n8n and Google Gemini, and publishes only after approval in Discord.",
  );

  return (
    <article className="np">
      <section className="np-hero">
        <div>
          <Link to="/projects" className="np-back">← All projects</Link>
          <h1>NuwiPost</h1>
          <p className="np-tagline">A tech news channel that asks me before it posts</p>
          <p>
            NuwiPost turns daily tech news into ready-to-publish social media posts. It collects the
            headlines, writes each post with AI, designs a flyer, and publishes to LinkedIn, Facebook,
            Instagram and TikTok, but only after I approve it in Discord.
          </p>
          <a
            className="np-button"
            href="https://medium.com/@nuwinda_lakshan/my-ai-writes-the-posts-nothing-goes-public-until-i-tap-5b681d65770b"
            target="_blank"
            rel="noreferrer"
          >
            Read the full story on Medium
          </a>
          <ul className="np-links" aria-label="See the posts">
            {links.map(({ label, href }) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        </div>
        <figure className="np-flyers">
          <img src={img("flyer-arc-browser.jpg")} width={720} height={900} alt="Flyer with the headline The Arc web browser is shutting down" />
          <img src={img("flyer-nvidia.jpg")} width={720} height={900} alt="Flyer with the headline Nvidia creates crisis team to handle CEO absence" />
          <figcaption>Sample flyers, drawn by the system from two real news stories.</figcaption>
        </figure>
      </section>

      <section>
        <dl className="np-numbers">
          {numbers.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p className="np-note">Numbers from 25 December 2026, three days after I built the first workflow.</p>
      </section>

      <section>
        <h2>Two steps are mine, the rest is automatic</h2>
        <p className="np-lead">
          I choose the story and approve each post by tapping a reaction in Discord, so it works from my
          phone. A weekly message then shows which posts did best.
        </p>
        <ol className="np-steps">
          {steps.map(({ who, title, text }) => (
            <li key={title} className={who === "Me" ? "is-me" : undefined}>
              <span>{who}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>What it looks like in use</h2>
        <div className="np-two np-shots">
          <figure>
            <div className="np-light"><img loading="lazy" src={img("discord-headlines.png")} width={545} height={678} alt="Discord message listing ten tech headlines with numbered buttons, eight of them picked" /></div>
            <figcaption>The day's headlines arrive in Discord. Here I had picked eight, and the bot reminds me that it writes three at most.</figcaption>
          </figure>
          <figure>
            <div className="np-light"><img loading="lazy" src={img("discord-approved.png")} width={544} height={646} alt="Discord approval card for the Arc browser post, showing its flyer, a Posted note with the TikTok link, and tick and cross buttons" /></div>
            <figcaption>An approval card after the tick. The post went out at the next check, and the card now shows its link.</figcaption>
          </figure>
        </div>
        <figure className="np-wide">
          <div className="np-scroll" tabIndex={0} role="region" aria-label="Workflow screenshot, scrolls sideways on small screens">
            <img loading="lazy" src={img("gemini-workflow.png")} width={1568} height={597} alt="n8n workflow that reads the article, asks Gemini, saves the posts, and reports a failure in Discord" />
          </div>
          <figcaption>The writing workflow in n8n. If Gemini is busy, it waits and tries again. If that also fails, it tells me in Discord.</figcaption>
        </figure>
        <figure className="np-wide">
          <img loading="lazy" src={img("n8n-overview.jpg")} width={1042} height={672} alt="n8n overview showing 3,748 production executions, 8 failed, and a list of published workflows" />
          <figcaption>The n8n overview on 25 December 2026.</figcaption>
        </figure>
      </section>

      <section>
        <h2>Problems solved along the way</h2>
        <div className="np-two">
          {problems.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
          <div>
            <h3>Failures I can see</h3>
            <p>Facebook refused the access token for a few minutes, then accepted the same one again. The card said so. A failed post is never resent by itself, because that could publish it twice.</p>
          </div>
          <div className="np-light"><img loading="lazy" src={img("discord-not-posted.png")} width={536} height={192} alt="Discord card saying Not posted, check your Page before you approve this again, with Facebook's permission error" /></div>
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
        <h2>Limits today</h2>
        <div className="np-two">
          {limits.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section>
        <h2>Built with</h2>
        <ul className="np-stack">
          {stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section className="np-cta">
        <h2>Want something like this?</h2>
        <p>Tell me which task you repeat every day.</p>
        <Link to="/contact" className="np-button">Start a Project</Link>
      </section>
    </article>
  );
}
