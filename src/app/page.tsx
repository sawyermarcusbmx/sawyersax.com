import { About } from "@/components/About";
import { BackgroundPicker } from "@/components/BackgroundPicker";
import { Booking } from "@/components/Booking";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Links } from "@/components/Links";
import { Music } from "@/components/Music";
import { Praise } from "@/components/Praise";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Videos } from "@/components/Videos";
import { Year } from "@/components/Year";
import { emailAddress, phoneDigits } from "@/lib/content";
import { loadContent, loadSite } from "@/lib/load";
import { absolute } from "@/lib/site";

export default function Home() {
  const c = loadContent();
  const site = loadSite();
  const hasPraise = c.quotes.length > 0 || c.gigs.length > 0;
  const nav = [
    c.videos.length > 0 && { href: "#watch", label: "Watch" },
    c.tracks.length > 0 && { href: "#listen", label: "Listen" },
    { href: "#about", label: "About" },
    hasPraise && { href: "#heard", label: "Heard at" },
    c.links.length > 0 && { href: "#follow", label: "Follow" },
  ].filter((item) => item !== false);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    jobTitle: "Saxophonist",
    description: c.description || undefined,
    url: absolute("/"),
    email: emailAddress(c.email) ?? undefined,
    sameAs: c.links.flatMap((l) => l.href ?? []),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-page">
        Skip to content
      </a>
      <Header name={c.name} logo={c.logo} nav={nav} showThemePicker={site.showThemePicker} defaultTheme={site.theme} />
      <main id="main">
        <Hero {...c} hasVideos={c.videos.length > 0} />
        {c.videos.length > 0 && <Videos videos={c.videos} />}
        {c.tracks.length > 0 && <Music tracks={c.tracks} />}
        <About bio={c.bio} instruments={c.instruments} styles={c.styles} eventTypes={c.eventTypes} area={c.area} />
        {hasPraise && <Praise quotes={c.quotes} gigs={c.gigs} />}
        {c.links.length > 0 && <Links links={c.links} />}
        <Booking name={c.name} emailText={c.email} email={emailAddress(c.email)} phoneText={c.phone} phone={phoneDigits(c.phone)} eventTypes={c.eventTypes} />
      </main>
      <footer className="wrap py-8 text-center text-body">© <Year built={new Date().getFullYear()} /> {c.name}</footer>
      <ScrollReveal />
      {site.showBackgroundPicker && <BackgroundPicker defaultBackground={site.heroBackground} />}
    </>
  );
}
