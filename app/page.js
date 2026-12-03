import Image from "next/image";
import WiringDemo from "../components/WiringDemo";
import CycleDemo from "../components/CycleDemo";
import Reveal from "../components/Reveal";
import Quiz from "../components/Quiz";
import Signup from "../components/Signup";
import Videos from "../components/Videos";

const links = [
  { name: "YouTube", href: "https://www.youtube.com/@aidenhvacstudies" },
  { name: "Instagram", href: "https://www.instagram.com/aidenhvacstudies/" },
  { name: "TikTok", href: "https://www.tiktok.com/@aidenhvacstudies" },
  { name: "Facebook", href: "https://www.facebook.com/aidenjoaquin.wang" },
];

const stats = [
  { n: "22.7K", l: "TikTok views on the furnace + A/C wiring diagram" },
  { n: "18.1K", l: "TikTok views on the heat pump wiring diagram" },
  { n: "87", l: "Instagram posts of diagrams, quizzes and field notes" },
];

const notes = [
  {
    t: "Gas furnace parts, mapped out",
    d: "Inducer motor, pressure switch, ignitor, flame sensor, transformer and capacitor in one diagram.",
  },
  {
    t: "Why does an evaporator coil freeze?",
    d: "Blower motor failure, restricted airflow, electrical problems and low refrigerant charge.",
  },
  {
    t: "Checking a thermostat with a multimeter",
    d: "Video walk-throughs of testing low-voltage connections.",
  },
  {
    t: "Control boards, capacitors, contactors",
    d: "The components behind the terminals, one at a time.",
  },
];

const journey = [
  {
    h: "Started with low-voltage terminals",
    p: "Learning what R, C, G, Y, W and O/B do, and how a thermostat talks to the equipment.",
  },
  {
    h: "Drew the wiring by hand",
    p: "Furnace and A/C first, then a heat pump with an air handler and auxiliary electric heat.",
  },
  {
    h: "Moved on to the hardware",
    p: "Control boards, capacitors, contactors, defrost boards, and checking circuits with a multimeter.",
  },
  {
    h: "Where it is heading",
    p: "Aiden is an aspiring HVAC technician and electrician, building skills in public.",
  },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <img src="/images/aiden-logo.jpg" alt="" width="36" height="36" />{" "}
          Aiden&apos;s HVAC Studies
        </a>
        <nav aria-label="Main">
          <a href="#diagrams">Diagrams</a>
          <a href="#cycle">Heat pumps</a>
          <a href="#quiz">Quiz</a>
          <a href="#videos">Videos</a>
          <a href="#cheatsheet">Cheat sheet</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap herogrid">
            <div>
              <p className="eyebrow">
                Independent HVAC &amp; electrical learning
              </p>
              <h1>See how the current flows.</h1>
              <p className="lead">
                Free interactive wiring guides for HVAC beginners. Pick a mode,
                watch the 24V signal move, and tap any terminal to see what it
                does.
              </p>
              <div className="row">
                <a className="btn sunbtn" href="#cheatsheet">
                  Get the free cheat sheet
                </a>
                <a className="btn ghost" href="#quiz">
                  Take the quiz
                </a>
              </div>
              <div className="herophoto">
                <Image
                  src="/images/aiden-headshot.jpg"
                  alt="Aiden Joaquin Wang"
                  width={84}
                  height={84}
                  priority
                />
                <p>
                  <b>Aiden Joaquin Wang</b>Aspiring HVAC technician and
                  electrician, learning in public.
                </p>
              </div>
            </div>
            <WiringDemo />
          </div>
          <div className="wrap stats">
            {stats.map((s) => (
              <div key={s.n}>
                <b>{s.n}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="diagrams" className="wrap sec">
          <Reveal>
            <h2>Wiring diagrams</h2>
            <p className="lead">
              The two most-watched diagrams from Aiden&apos;s TikTok, kept in
              one place.
            </p>
          </Reveal>
          <Reveal className="grid2">
            <figure>
              <img
                src="/images/furnace-ac-wiring.png"
                alt="Wiring diagram for a furnace and A/C system"
              />
              <figcaption>
                Furnace and A/C condenser, using the 24V low-voltage control
                circuit.
              </figcaption>
            </figure>
            <figure>
              <img
                src="/images/heat-pump-wiring.png"
                alt="Wiring diagram for a heat pump with air handler and auxiliary electric heat"
              />
              <figcaption>
                Heat pump with an air handler and auxiliary electric heat.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <h3 className="mt">More study notes</h3>
            <ul className="notes">
              {notes.map((n) => (
                <li key={n.t}>
                  <strong>{n.t}</strong>
                  <span>{n.d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="cycle" className="dark band">
          <div className="wrap">
            <div className="split">
              <Reveal>
                <p className="eyebrow">Refrigeration cycle</p>
                <h2>How a heat pump moves heat</h2>
                <p className="lead">
                  Flip between cooling and heating and watch the refrigerant
                  change direction. The O/B terminal from the wiring diagram is
                  what flips the reversing valve.
                </p>
              </Reveal>
              <Reveal>
                <CycleDemo />
              </Reveal>
            </div>
            <Reveal className="realdiagrams">
              <figure>
                <Image
                  src="/images/reversing-valve.png"
                  alt="Reversing valve in cooling and heating mode"
                  width={487}
                  height={539}
                />
                <figcaption>
                  Aiden&apos;s reversing valve diagram: the same valve, two flow
                  paths.
                </figcaption>
              </figure>
              <figure>
                <Image
                  src="/images/refrigeration-cycle.png"
                  alt="Heat pump refrigeration cycle in cooling mode"
                  width={442}
                  height={584}
                />
                <figcaption>
                  Aiden&apos;s full cooling-mode cycle, from compressor to
                  accumulator.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section id="quiz" className="band">
          <div className="wrap split">
            <Reveal>
              <h2>Check what you learned</h2>
              <p className="lead">
                Ten questions drawn from Aiden&apos;s own quizzes: thermostat
                terminals first, then compressors, contactors, capacitors and
                coils.
              </p>
            </Reveal>
            <Reveal>
              <Quiz />
            </Reveal>
          </div>
        </section>

        <section id="videos" className="wrap sec">
          <Reveal>
            <h2>Watch Aiden work through it</h2>
            <p className="lead">
              Hands-on walk-throughs: furnace inspections, blower and inducer
              motors, and more.
            </p>
            <Videos />
            <div className="row">
              <a
                className="btn sunbtn"
                href="https://www.youtube.com/@aidenhvacstudies"
                target="_blank"
                rel="noreferrer"
              >
                Subscribe on YouTube
              </a>
            </div>
          </Reveal>
        </section>

        <section className="band systems">
          <div className="wrap split">
            <Reveal>
              <h2>The systems Aiden studies</h2>
              <p className="lead">
                Split systems, air handlers, rooftop units and ductless
                mini-splits. The wiring changes, but the thermostat logic stays
                familiar.
              </p>
            </Reveal>
            <Reveal>
              <Image
                src="/images/hvac-systems.jpg"
                alt="HVAC systems: condenser, furnace with coil, air handler, rooftop units and mini-splits"
                width={520}
                height={520}
              />
            </Reveal>
          </div>
        </section>

        <section id="journey" className="wrap sec">
          <Reveal>
            <h2>Aiden&apos;s learning journey</h2>
            <ol className="timeline">
              {journey.map((j) => (
                <li key={j.h}>
                  <h3>{j.h}</h3>
                  <p>{j.p}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="cheatsheet" className="dark band">
          <div className="wrap split">
            <Reveal>
              <h2>Free thermostat terminal cheat sheet</h2>
              <p className="lead">
                R, RH, RC, C, Y, G, W, O/B and E/Aux on one page. Print it, keep
                it in your toolbag.
              </p>
              <ul className="notes plain">
                <li>
                  <strong>Learner requests</strong>
                  <span>
                    Viewers already ask for two-stage furnaces and defrost
                    wiring. Subscribers get first say on the next diagram.
                  </span>
                </li>
              </ul>
            </Reveal>
            <Reveal>
              <div className="quiz">
                <Signup source="homepage" />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="follow" className="wrap sec">
          <Reveal>
            <h2>Follow along</h2>
            <div className="row">
              {links.map((l) => (
                <a
                  key={l.name}
                  className="btn ghost dk"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.name}
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt">
            <div className="contact">
              <h3>Hiring a trainee or offering mentorship?</h3>
              <p>
                Aiden is looking for an entry-level HVAC or electrical
                opportunity in the Los Angeles area. Message him on Facebook or
                Instagram and he will reply.
              </p>
              <a
                className="btn"
                href="https://www.facebook.com/aidenjoaquin.wang"
                target="_blank"
                rel="noreferrer"
              >
                Get in touch
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>
            Educational content from an independent learner. Not a licensed
            technician yet, and not professional advice. HVAC and electrical
            work can be dangerous.
          </p>
          <p className="small">
            Design concept prepared for Aiden Joaquin Wang. Diagrams and logo
            are his.
          </p>
        </div>
      </footer>
    </>
  );
}
