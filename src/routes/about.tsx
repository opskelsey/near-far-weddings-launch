import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUp, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IntakeSection } from "@/components/intake-section";
import headshot from "@/assets/kelsey-marshall-desert.jpg";
import staffMeetingArena from "@/assets/staff_meeting-2.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Kelsey Marshall | Marshall & Rose Events" },
      {
        name: "description",
        content:
          "Meet Kelsey Marshall: lifelong organizer, wedding planner, and experienced coordinator of celebrations, corporate gatherings, and world records.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "About Kelsey Marshall | Marshall & Rose Events" },
      {
        property: "og:description",
        content:
          "Meet Kelsey Marshall: lifelong organizer, wedding planner, and experienced coordinator of celebrations, corporate gatherings, and world records.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function Star({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`celestial-star ${className}`}>✦</span>;
}

function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState('Not sure yet');

  return (
    <div id="top" className="wedding-site about-page">
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="Marshall & Rose Events home">MARSHALL <span>&</span> ROSE<small>E V E N T S</small></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/" hash="offerings">Wedding Services</Link>
          <Link to="/about" aria-current="page">About</Link>
          <Button asChild variant="outline" className="nav-cta"><a href="#inquire">Let’s begin <ArrowRight /></a></Button>
        </nav>
        <Button className="mobile-menu" variant="ghost" size="icon" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link to="/" hash="offerings" onClick={() => setMenuOpen(false)}>Wedding Services<ArrowRight size={16} /></Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About<ArrowRight size={16} /></Link>
          <a href="#inquire" onClick={() => setMenuOpen(false)}>Let’s begin<ArrowRight size={16} /></a>
        </nav>}
      </header>

      <main>
        <section className="about-intro section-space" aria-labelledby="about-page-heading">
          <div className="ornament"><span /><Star /><span /></div>
          <div className="about-intro-grid">
            <div className="about-intro-copy">
              <h1 id="about-page-heading" className="about-page-title">Hello! I’m <em>Kelsey.</em></h1>
              <p>I'm your logistics mastermind, your timeline keeper, and your biggest hype person on your wedding day. I help couples create stress-free celebrations, designed around the experiences that matter most to them.</p>
              <p>I started planning events more than 10 years ago and have since directed and executed over 60 gatherings, from weddings and intimate banquets to corporate retreats and keynotes. Weddings hold a soft spot in my heart, but the variety of events I’ve worked on has taught me to be adaptable, resourceful, and quick at figuring things out when plans change. <br /><br />On this day that you've dreamed about, you deserve to have someone in your corner who has all the details handled.</p>
            </div>
            <figure className="about-portrait"><div className="headshot-wrap about-headshot"><img src={headshot} alt="Kelsey Marshall holding a bouquet in front of desert red-rock cliffs" width={1280} height={1920} fetchPriority="high" /></div><figcaption className="hm-photo-caption">Photo courtesy of Vow to Wander Elopements</figcaption></figure>
          </div>
        </section>

        <section className="kind-words about-kind-words section-space" aria-labelledby="kind-words-heading">
          <div className="ornament"><span /><Star /><span /></div>
          <h2 id="kind-words-heading">Kind <em>Words</em></h2>
          <div className="testimonials-grid">
            <figure>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>Kelsey does an absolutely amazing job with event planning! She is incredibly organized and detail-oriented, and it truly shows in her work. She goes above and beyond to make sure that everything runs smoothly. Her dedication, communication, and professionalism make all experiences enjoyable and stress-free. I would highly recommend Kelsey to anyone looking for someone who will make their special occasion memorable and beautiful. She is so great at what she does!</blockquote>
              <figcaption>Windee</figcaption>
            </figure>
            <figure>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>Kelsey is a true event-planning aficionado. She’s the full package: creative, attentive, timely, and organized. Kelsey listens to my ideas, helps me plan the best approach, and takes care of every little detail. She stays true to my vision while taking the weight of planning off my shoulders. She thinks of all the moving parts that I didn’t even know existed. I’m never worried when Kelsey takes on event planning for me. She never misses a step.</blockquote>
              <figcaption>Hannah</figcaption>
            </figure>
            <figure>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>Working with Kelsey is great because your brain is free to focus on what you care about. You know the details and problem-solving are handled. She’s excellent at anticipating and solving small issues before they ever reach you.</blockquote>
              <figcaption>Alex</figcaption>
            </figure>
          </div>
        </section>

        <section className="experience section-space" aria-labelledby="experience-heading">
          <div className="about-section-inner experience-editorial">
            <div className="experience-grid">
              <div className="experience-copy">
                <h2 id="experience-heading" className="experience-heading"><span>Life before</span><em>wedding planning</em></h2>
                <div className="experience-body">
                  <p>Before wedding planning became my main focus, I spent years running high-stakes gatherings that looked nothing like a traditional bridal portfolio, from 10,000-person tech keynotes to multi-aircraft skydiving world records. Those rooms were loud, fast-moving, and packed with variables, where a missed cue sheet, a aircraft exit hiccup, or a sudden shift in schedule had to be solved on the spot without letting the crowd feel the strain.<br /><br />That unconventional path is why I run weddings the way I do, with an emphasis on seamless logistics. Producing shows for thousands of people taught me how to keep complex timelines calm and invisible. Six-figure event sponsorship and expense budgets taught me to stay diligent and resourceful, ensuring that no details were missed. When it comes to weddings, you need someone who can read a room, adapt when plans bend, and handle the issues without you ever knowing about them.<br /><br />Because I built my chops in high-pressure, real-world events, you get to stay present with the people you love while I keep the day moving smoothly.</p>
                  <p>{'\n'}</p>
                </div>
              </div>
              <figure className="experience-figure">
                <div className="experience-photo-frame">
                  <img src={staffMeetingArena} alt="A crowded auditorium facing three large screens that read Welcome to Staff Meeting" width={1920} height={1280} loading="lazy" />
                </div>
                <figcaption className="hm-photo-caption">A room I know by heart. I led content and creative direction here for more than three dozen keynotes.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <IntakeSection service={service} onServiceChange={setService} />
      </main>

      <footer className="site-footer"><div className="footer-contact"><p className="footer-location">Arizona-rooted, travel bag ready.</p><Star /></div><div className="footer-bottom"><span>© 2026 Marshall & Rose Events</span><Button asChild variant="ghost" size="icon"><a href="#top" aria-label="Back to top"><ArrowUp size={17} /></a></Button></div></footer>
    </div>
  );
}
