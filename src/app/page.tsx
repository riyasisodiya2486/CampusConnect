"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { modules } from "@/data/modules";

const zones = [
  { name: "Main Gate", module: "GeoAuth", text: "Dynamic entry and attendance control", x: 15, y: 72 },
  { name: "Academic Block", module: "EcoGrid", text: "Timetable-linked occupancy and energy", x: 38, y: 28 },
  { name: "Parking Area", module: "ParkGrid", text: "Computer vision parking intelligence", x: 72, y: 68 },
  { name: "Canteen", module: "BiteCast", text: "Digital ordering and pickup queues", x: 64, y: 38 },
  { name: "Administration", module: "Pulse", text: "Infrastructure and operational oversight", x: 24, y: 48 },
  { name: "Utility Zone", module: "CleanGrid", text: "Sensor-based waste operations", x: 82, y: 26 },
];

const demoTabs = ["Attendance", "Parking", "Canteen", "Energy", "Infrastructure", "Career"];

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="CampusConnect home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>CampusConnect</span>
    </a>
  );
}

function CampusVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "campus-visual compact" : "campus-visual"} aria-label="Interactive procedural campus visualization">
      <div className="scene-grid" />
      <div className="campus-shadow" />
      <div className="building b1"><b /></div>
      <div className="building b2"><b /></div>
      <div className="building b3"><b /></div>
      <div className="building b4"><b /></div>
      <div className="building b5"><b /></div>
      <div className="building b6"><b /></div>
      <div className="green-zone g1" />
      <div className="green-zone g2" />
      <div className="path p1" /><div className="path p2" /><div className="path p3" />
      <span className="flow f1" /><span className="flow f2" /><span className="flow f3" />
      {!compact && (
        <>
          <div className="holo holo1"><span /><b>Live Attendance</b></div>
          <div className="holo holo2"><span /><b>Parking Available</b></div>
          <div className="holo holo3"><span /><b>Energy Monitoring</b></div>
          <div className="holo holo4"><span /><b>Campus Operations</b></div>
        </>
      )}
    </div>
  );
}

function ModuleVisual({ index }: { index: number }) {
  const accent = modules[index].accent;
  if (index === 0) return <div className="module-ui id-ui"><div className="id-card"><div className="avatar"><span /></div><div><b>ARIA STUDENT</b><small>ID · 2026-1842</small></div><div className="qr">{Array.from({ length: 36 }, (_, i) => <i key={i} />)}</div></div><div className="gate"><span /><span /><b>Gate A · verified</b></div></div>;
  if (index === 1) return <div className="module-ui parking-ui"><div className="parking-grid">{Array.from({ length: 12 }, (_, i) => <div className={i === 2 || i === 7 || i === 10 ? "occupied" : ""} key={i}>{i === 2 || i === 7 || i === 10 ? <b>◆</b> : <i />}</div>)}</div><div className="meter"><b>9 / 12</b><span><i /></span><small>Illustrative occupancy</small></div></div>;
  if (index === 2) return <div className="module-ui food-ui"><div className="food-card"><div className="food-img">◉</div><div><b>Smart bowl</b><small>Preparing</small></div><strong>#A24</strong></div><div className="queue"><span>QUEUED</span><i /><span>READY</span><i /><span>PICKUP</span></div></div>;
  if (index === 3) return <div className="module-ui room-ui"><div className="room"><div className="board" /><div className="light on" /><div className="ac">AC · 22°</div><div className="desk d1" /><div className="desk d2" /><div className="desk d3" /><div className="sensor">occupied</div></div><div className="energy-line"><b>48%</b><span><i /></span><small>Current demo state</small></div></div>;
  if (index === 4) return <div className="module-ui waste-ui"><div className="campus-pins"><i className="pin p-a" /><i className="pin p-b" /><i className="pin p-c" /><i className="pin p-d" /></div><div className="bin-list"><div><span>Bin A-12</span><b>82%</b></div><div><span>Bin C-04</span><b>46%</b></div><div><span>Bin B-08</span><b>71%</b></div></div></div>;
  if (index === 5) return <div className="module-ui event-ui"><div className="event-map"><i /><i /><i /><b>EVENT ZONE</b></div><div className="event-list"><div><span>Guest 14</span><b>Authorized</b></div><div><span>Guest 29</span><b>Check-in</b></div></div></div>;
  if (index === 6) return <div className="module-ui heat-ui"><div className="heatmap"><i className="heat h1" /><i className="heat h2" /><i className="heat h3" /><i className="heat h4" /></div><div className="review"><small>Human review</small><b>Academic Block</b><span>Moderate density</span></div></div>;
  if (index === 7) return <div className="module-ui route-ui"><svg viewBox="0 0 500 300" role="img" aria-label="Illustrative dynamic campus route"><path d="M35 245 C120 240 95 130 180 150 S300 60 455 88" /><path className="closed" d="M180 150 C235 150 235 90 300 92" /><circle cx="35" cy="245" r="7" /><circle cx="455" cy="88" r="7" /></svg><div className="route-alert">Route recalculated · 1.8 km demo</div></div>;
  if (index === 8) return <div className="module-ui career-ui"><div className="radar"><i /><i /><i /><b>78</b></div><div className="career-info"><small>JOB MATCH</small><b>Product & Analytics</b><div><span>Python</span><i /><span>Ready</span></div><div><span>System Design</span><i /><span>Priority</span></div></div></div>;
  if (index === 9) return <div className="module-ui comm-ui"><div className="audience"><small>Send to</small><b>Computer Science · 2nd Year</b><div>All classes <span>240 recipients</span></div></div><div className="delivery"><span>Preparing</span><i /><span>Delivered</span><i /><span>Read</span></div></div>;
  if (index === 10) return <div className="module-ui ticket-ui"><div className="ticket-map"><i className="issue i1" /><i className="issue i2" /><i className="issue i3" /></div><div className="ticket-list"><div><b>P-104</b><span>Lighting · High</span></div><div><b>P-109</b><span>Water · In progress</span></div></div></div>;
  if (index === 11) return <div className="module-ui faculty-ui"><div className="faculty"><div className="faculty-photo">AS</div><div><b>Dr. Anika Shah</b><small>Computer Science</small></div><span className="available">Available</span></div><div className="faculty"><div className="faculty-photo">RM</div><div><b>Prof. Rahul Mehta</b><small>Applied Physics</small></div><span className="class">In Class</span></div></div>;
  return <div className="module-ui drishti-mini"><div className="mini-map"><i /><i /><i /><i /><svg viewBox="0 0 400 220"><path d="M70 170L145 95L210 140L300 60L350 110" /><path d="M145 95L200 45L300 60" /></svg></div><div className="mini-metrics"><div><b>82</b><span>Attendance</span></div><div><b>64%</b><span>Parking</span></div><div><b>Normal</b><span>Operations</span></div></div></div>;
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [menu, setMenu] = useState(false);
  const [zone, setZone] = useState(0);
  const [demo, setDemo] = useState(0);
  const [drishtiLayer, setDrishtiLayer] = useState("Campus overview");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".section-heading, .ecosystem-layout, .explorer, .feature, .browser-frame, .pipeline, .architecture-stack, .benefits article, .demo-shell, .final-cta>div:last-child"
    );

    revealTargets.forEach((target, index) => {
      target.classList.add("reveal");
      target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
    });

    if (reducedMotion) {
      revealTargets.forEach((target) => target.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((target) => observer.observe(target));

    const spotlight = document.querySelector<HTMLElement>(".cursor-light");
    const handlePointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
      spotlight?.classList.add("active");
    };
    const handlePointerLeave = () => spotlight?.classList.remove("active");

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <>
      <div className="cursor-light" aria-hidden="true" />
      {!loaded && (
        <div className="preloader" role="status" aria-label="Loading CampusConnect">
          <div className="loader-mark"><i /><i /><i /><i /><span /></div>
          <div className="loader-word">CampusConnect</div>
        </div>
      )}
      <div id="top" className="site">
        <nav className="navbar" aria-label="Main navigation">
          <Logo />
          <div className="nav-links">
            <a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#architecture">Architecture</a><a href="#impact">Impact</a>
          </div>
          <a className="nav-cta" href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">Launch App <span>↗</span></a>
          <button className="menu-button" type="button" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /></button>
        </nav>
        {menu && <div className="mobile-menu"><Logo /><a href="#platform" onClick={() => setMenu(false)}>Platform</a><a href="#solutions" onClick={() => setMenu(false)}>Solutions</a><a href="#architecture" onClick={() => setMenu(false)}>Architecture</a><a href="#impact" onClick={() => setMenu(false)}>Impact</a><a href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">Launch App ↗</a></div>}

        <main>
          <section className="hero">
            <div className="hero-grid" />
            <div className="hero-copy">
              <div className="eyebrow"><span /> INTELLIGENT CAMPUS OPERATING SYSTEM</div>
              <h1>One Campus.<br />One <em>Intelligent</em><br />Operating System.</h1>
              <p>CampusConnect unifies campus security, mobility, energy, student services, career intelligence, and operational analytics into one connected digital ecosystem.</p>
              <div className="hero-actions"><a className="primary" href="#platform">Explore the Platform <span>↓</span></a><a className="secondary" href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">Launch CampusConnect <span>↗</span></a></div>
            </div>
            <CampusVisual />
            <a className="scroll-cue" href="#platform"><span>SCROLL TO EXPLORE</span><i /></a>
          </section>

          <section id="platform" className="ecosystem section">
            <div className="section-heading"><div><span className="kicker">THE ECOSYSTEM</span><h2>Every campus system.<br /><em>Connected.</em></h2></div><p>From classroom attendance to infrastructure intelligence, CampusConnect brings fragmented campus operations into a single, interconnected ecosystem.</p></div>
            <div className="ecosystem-layout">
              <div className="orbit" aria-label="CampusConnect module ecosystem">
                <div className="orbit-ring ring1" /><div className="orbit-ring ring2" />
                <div className="core"><span>CC</span><b>CampusConnect</b><small>Unified Platform</small></div>
                {["GeoAuth","ParkGrid","BiteCast","EcoGrid","Drishti","SafePath","FitAI","Pulse"].map((name, i) => <button type="button" className={`orbit-node node${i}`} key={name} aria-label={name}><i /><span>{name}</span></button>)}
              </div>
              <div className="metrics">
                <div><strong>13</strong><span>Integrated Modules</span></div>
                <div><strong>1</strong><span>Unified Platform</span></div>
                <div><strong>AI</strong><span>Powered Intelligence</span></div>
                <div><strong>Real-Time</strong><span>Operations</span></div>
              </div>
            </div>
          </section>

          <section className="campus-explorer section">
            <div className="section-heading"><div><span className="kicker">THE DIGITAL TWIN</span><h2>Explore the<br />connected campus.</h2></div><small>Illustrative demo environment</small></div>
            <div className="explorer">
              <div className="campus-map">
                <div className="map-grid" />
                <div className="map-building mb1" /><div className="map-building mb2" /><div className="map-building mb3" /><div className="map-building mb4" /><div className="map-path mp1" /><div className="map-path mp2" />
                {zones.map((item, i) => <button type="button" key={item.name} className={zone === i ? "map-hotspot active" : "map-hotspot"} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => setZone(i)} aria-label={`Explore ${item.name}`}><i /><span>{item.name}</span></button>)}
              </div>
              <div className="zone-panel" key={zone}>
                <span className="kicker">ZONE 0{zone + 1}</span><h3>{zones[zone].name}</h3><small>{zones[zone].module}</small><p>{zones[zone].text}</p>
                <a href="#solutions">Explore module <span>→</span></a>
              </div>
            </div>
          </section>

          <section id="solutions" className="features">
            {modules.map((module, index) => (
              <article className={`feature ${index % 2 ? "reverse" : ""}`} key={module.name} style={{ "--accent": module.accent } as React.CSSProperties}>
                <div className="feature-copy">
                  <div className="feature-number">MODULE <b>{module.number}</b></div><span className="kicker" style={{ color: module.accent }}>{module.category}</span>
                  <h2>{module.headline}</h2><p>{module.description}</p>
                  <ul>{module.capabilities.map(capability => <li key={capability}><i />{capability}</li>)}</ul>
                </div>
                <div className="feature-visual"><div className="visual-top"><span>DEMO / SIMULATED</span><i /><i /><i /></div><ModuleVisual index={index} /></div>
              </article>
            ))}
          </section>

          <section className="drishti section" id="drishti">
            <div className="section-heading"><div><span className="kicker">THE INTELLIGENCE LAYER</span><h2>Meet Drishti.</h2></div><p>The central command center for your entire campus.</p></div>
            <div className="browser-frame">
              <div className="browser-bar"><div><i /><i /><i /></div><span>drishti.campusconnect / command</span><small>DEMO</small></div>
              <div className="drishti-shell">
                <aside><b>DRISHTI</b>{["Campus overview","Attendance","Mobility","Energy","Safety","Infrastructure","Career intelligence"].map(layer => <button type="button" className={drishtiLayer === layer ? "active" : ""} onClick={() => setDrishtiLayer(layer)} key={layer}><i />{layer}</button>)}</aside>
                <div className="command-main">
                  <div className="command-header"><div><small>OPERATING VIEW</small><h3>{drishtiLayer}</h3></div><div className="status"><i /> System nominal</div></div>
                  <div className="command-grid">
                    <div className="command-map"><div className="map-grid" /><div className="command-building c1" /><div className="command-building c2" /><div className="command-building c3" /><div className="command-building c4" /><svg viewBox="0 0 600 360"><path d="M50 300L170 220L250 250L330 120L480 170L550 70" /><path d="M170 220L220 90L330 120" /><circle cx="170" cy="220" r="5" /><circle cx="330" cy="120" r="5" /><circle cx="480" cy="170" r="5" /></svg><div className="command-tooltip">Academic Block<br /><b>Operational</b></div></div>
                    <div className="command-rail"><div><small>ATTENDANCE</small><b>82%</b><span><i /></span></div><div><small>PARKING</small><b>64%</b><span><i /></span></div><div><small>OPEN TICKETS</small><b>07</b><span className="dots">•••••••</span></div></div>
                  </div>
                  <div className="command-bottom"><div><small>ENERGY LOAD</small><div className="bars">{[42,58,48,70,63,82,76,68,88,72,64,79].map((n,i)=><i style={{height:`${n}%`}} key={i}/>)}</div></div><div><small>ACTIVITY</small><p><b>09:42</b> Parking zone update</p><p><b>09:38</b> Attendance sync complete</p></div></div>
                </div>
              </div>
            </div>
          </section>

          <section className="how section" id="architecture">
            <div className="section-heading"><div><span className="kicker">HOW IT WORKS</span><h2>One continuous<br />intelligence loop.</h2></div></div>
            <div className="pipeline">
              {[
                ["01","Sense","Campus devices, BLE beacons, IoT sensors, cameras, and software systems collect authorized operational signals."],
                ["02","Connect","Real-time APIs, WebSockets, and event processing connect campus modules."],
                ["03","Intelligence","AI models, graph relationships, and analytics transform data into actionable insights."],
                ["04","Act","Dashboards, automation systems, and notifications support timely operational decisions."],
              ].map((stage,i)=><div className="stage" key={stage[0]}><span>{stage[0]}</span><div className="stage-icon"><i /></div><h3>{stage[1]}</h3><p>{stage[2]}</p>{i<3&&<b className="pipeline-arrow">→</b>}</div>)}
            </div>
          </section>

          <section className="architecture section">
            <div className="section-heading"><div><span className="kicker">TECHNOLOGY ARCHITECTURE</span><h2>Built as an<br />interconnected ecosystem.</h2></div></div>
            <div className="architecture-stack">
              {[
                ["01","Campus devices & interfaces","Web · Mobile · Kiosks"],
                ["02","IoT, BLE & sensors","ESP32 · BLE · Cameras"],
                ["03","Real-time communication","APIs · WebSockets · Events"],
                ["04","AI & computer vision","AI · Vision · Predictive Analytics"],
                ["05","Graph & data services","Neo4j · Graph Analytics"],
                ["06","Drishti command center","Unified intelligence"],
              ].map((layer,i)=><div className="arch-layer" key={layer[0]}><span>{layer[0]}</span><div><b>{layer[1]}</b><small>{layer[2]}</small></div><i>{i<5?"↓":""}</i></div>)}
            </div>
          </section>

          <section id="impact" className="impact section">
            <div className="section-heading"><div><span className="kicker">DESIGNED FOR EVERYONE</span><h2>Designed for a<br />smarter campus.</h2></div></div>
            <div className="benefits">
              {[
                ["01","Administrators","Unified visibility, operational insights, and better decision support.","◎"],
                ["02","Students","Convenient campus services, smarter navigation, and career readiness.","△"],
                ["03","Faculty","Simplified attendance, communication, and availability management.","◇"],
                ["04","Campus Operations","Proactive maintenance, resource monitoring, and coordinated workflows.","⌘"],
              ].map((benefit)=><article key={benefit[1]}><span>{benefit[0]}</span><b>{benefit[3]}</b><h3>{benefit[1]}</h3><p>{benefit[2]}</p></article>)}
            </div>
          </section>

          <section className="product-demo section" id="demo">
            <div className="section-heading"><div><span className="kicker">INTERACTIVE PREVIEW</span><h2>Experience<br />CampusConnect.</h2></div><p>Simulated product experience · No live data</p></div>
            <div className="demo-shell">
              <aside>{demoTabs.map((tab,i)=><button type="button" className={demo===i?"active":""} onClick={()=>setDemo(i)} key={tab}><i />{tab}</button>)}</aside>
              <div className="demo-main">
                <div className="demo-header"><div><small>SIMULATION</small><h3>{demoTabs[demo]}</h3></div><span><i /> LIVE DEMO</span></div>
                <div className="demo-grid">
                  <div className="demo-visual"><div className="demo-radar"><i /><i /><i /><span>{82 - demo * 3}%</span></div></div>
                  <div className="demo-data"><small>CURRENT VIEW</small><h4>{["Verified attendance","Available parking","Kitchen queue","Room energy load","Open infrastructure","Career match"][demo]}</h4><div className="demo-bars">{[55,72,48,82,68,92].map((n,i)=><i style={{height:`${n}%`}} key={i}/>)}</div></div>
                </div>
              </div>
            </div>
          </section>

          <section className="final-cta">
            <div className="cta-grid" /><CampusVisual compact />
            <div><span className="kicker">THE CAMPUS OPERATING SYSTEM</span><h2>Ready to connect<br />your campus?</h2><p>Bring your campus operations, intelligence, and student services together with CampusConnect.</p><div className="hero-actions"><a className="primary" href={siteConfig.appUrl} target="_blank" rel="noopener noreferrer">Launch CampusConnect <span>↗</span></a><a className="secondary" href="#platform">Explore the Platform</a></div></div>
          </section>
        </main>

        <footer>
          <Logo /><p>Connecting spaces, people, and intelligence.</p><div><a href="#platform">Platform</a><a href="#solutions">Solutions</a><a href="#architecture">Architecture</a><a href="#impact">Impact</a></div><small>© 2026 CampusConnect</small>
        </footer>
      </div>
    </>
  );
}
